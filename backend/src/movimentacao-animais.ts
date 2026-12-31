import { RowDataPacket } from 'mysql2/promise';
import { pool } from './database';

type AreaId = number | null;
type Status = 'ATIVO' | 'VENDIDO' | 'MORTO';

interface Inscricao extends RowDataPacket {
  areaId: number;
  inscricao: string;
  areaNome: string;
}

interface Animal extends RowDataPacket {
  id: number;
  areaId: AreaId;
  sexo: 'F' | 'M';
  dataNascimento: string | null;
  status: Status;
  dataAtualizacao: string;
  dataEntrada: string;
  origem: 'COMPRA' | 'NASCIMENTO' | 'DOACAO';
  areaEntradaId: AreaId;
  aquisicaoId: number | null;
  notaEntrada: string | null;
  fornecedor: string | null;
  fornecedorAquisicao: string | null;
  comprador: string | null;
  dataVenda: string | null;
  areaVendaId: AreaId;
  vendaId: number | null;
  notaVenda: string | null;
}

interface MudancaStatus extends RowDataPacket {
  animalId: number;
  data: string;
  origem: Status;
  destino: Status;
}

interface Quantidades {
  entradas: number;
  saidas: number;
}

interface EventoEstoque {
  animal: Animal;
  data: string;
  tipo: keyof Quantidades;
  quantidade: 0 | 1;
  entradaInicial?: boolean;
  venda?: boolean;
}

async function carregarEstoque(produtorId: number) {
  const conexao = await pool.getConnection();
  try {
    await conexao.query('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ');
    await conexao.query('START TRANSACTION READ ONLY');
    const [inscricoes] = await conexao.query<Inscricao[]>(`
      SELECT id AS areaId, inscricao, nome AS areaNome FROM areas
      WHERE produtor_id = ? ORDER BY inscricao, id`, [produtorId]);
    const [animais] = await conexao.query<Animal[]>(`
      SELECT a.id, a.area_id AS areaId, a.sexo, a.status, a.data_nascimento AS dataNascimento,
        DATE(a.atualizado_em) AS dataAtualizacao,
        CASE a.origem
          WHEN 'NASCIMENTO' THEN COALESCE(a.data_nascimento, DATE(a.criado_em))
          WHEN 'COMPRA' THEN COALESCE(a.data_compra, DATE(a.criado_em))
          ELSE DATE(a.criado_em)
        END AS dataEntrada,
        a.origem, COALESCE(aq.area_id, a.area_id) AS areaEntradaId, aq.id AS aquisicaoId,
        NULLIF(TRIM(a.numero_nota_fiscal), '') AS notaEntrada, NULLIF(TRIM(a.fornecedor), '') AS fornecedor,
        NULLIF(TRIM(aq.fornecedor), '') AS fornecedorAquisicao, NULLIF(TRIM(v.comprador_nome), '') AS comprador,
        v.id AS vendaId, v.data_emissao AS dataVenda, v.area_id AS areaVendaId,
        NULLIF(TRIM(v.numero_nota_fiscal), '') AS notaVenda
      FROM animais a
      LEFT JOIN aquisicoes_animais aq ON aq.id = a.aquisicao_id AND aq.produtor_id = a.produtor_id
      LEFT JOIN venda_animais va ON va.animal_id = a.id
      LEFT JOIN vendas v ON v.id = va.venda_id AND v.produtor_id = a.produtor_id
      WHERE a.produtor_id = ? ORDER BY a.id`, [produtorId]);
    const [historico] = await conexao.query<MudancaStatus[]>(`
      SELECT h.animal_id AS animalId, DATE(h.alterado_em) AS data,
        h.status_origem AS origem, h.status_destino AS destino
      FROM historico_status h JOIN animais a ON a.id = h.animal_id
      WHERE a.produtor_id = ? ORDER BY h.alterado_em, h.id`, [produtorId]);

    await conexao.commit();
    return { inscricoes, animais, historico };
  } catch (erro) {
    await conexao.rollback();
    throw erro;
  } finally {
    conexao.release();
  }
}

export async function consultarMovimentacaoAnimais(produtorId: number, ano: number, filtroAreaId: AreaId) {
  const { inscricoes, animais, historico } = await carregarEstoque(produtorId);
  if (filtroAreaId !== null && !inscricoes.some(area => area.areaId === filtroAreaId)) return null;
  return montarMovimentacao(ano, filtroAreaId, inscricoes, montarEventosEstoque(animais, historico));
}

function montarEventosEstoque(animais: Animal[], historico: MudancaStatus[]): EventoEstoque[] {
  const historicoPorAnimal = new Map<number, MudancaStatus[]>();
  for (const mudanca of historico) {
    const anteriores = historicoPorAnimal.get(mudanca.animalId) ?? [];
    anteriores.push(mudanca);
    historicoPorAnimal.set(mudanca.animalId, anteriores);
  }

  const eventos: EventoEstoque[] = [];
  for (const animal of animais) {
    const temVenda = animal.vendaId !== null && animal.dataVenda !== null;
    const historicoAnimal = historicoPorAnimal.get(animal.id) ?? [];
    // Uma reativação seguida de nova baixa no mesmo dia não altera o saldo diário.
    const mudancas = historicoAnimal.filter((mudanca, index) => {
      if (!temVenda) return true;
      const anterior = historicoAnimal[index - 1];
      const proxima = historicoAnimal[index + 1];
      if (mudanca.destino === 'ATIVO' && proxima?.destino === 'VENDIDO' && proxima.data === mudanca.data) return false;
      return !(mudanca.destino === 'VENDIDO' && anterior?.destino === 'ATIVO' && anterior.data === mudanca.data);
    });
    let voltaAtivo = -1;
    let baixaDaVenda = -1;
    for (const [index, mudanca] of mudancas.entries()) {
      if (mudanca.destino === 'ATIVO') voltaAtivo = index;
      // Registros repetidos de VENDIDO representam uma única baixa.
      if (temVenda && mudanca.destino === 'VENDIDO' && mudanca.origem !== 'VENDIDO' &&
          mudancas[index - 1]?.destino !== 'VENDIDO') baixaDaVenda = index;
    }
    // Edições antigas de venda removiam o vínculo e restauravam o animal sem registrar a volta.
    const historicoAplicado = !temVenda && animal.status === 'ATIVO' ? mudancas.slice(0, voltaAtivo + 1) : mudancas;
    let ativo = true;
    let ultimaData = animal.dataEntrada;
    eventos.push({ animal, data: ultimaData, tipo: 'entradas', quantidade: 1, entradaInicial: true });

    const registrarStatus = (novoAtivo: boolean, data: string, venda = false) => {
      if (ativo === novoAtivo && !venda) return;
      const tipo = novoAtivo ? 'entradas' : 'saidas';
      ultimaData = data < ultimaData ? ultimaData : data;
      eventos.push({ animal, data: ultimaData, tipo, quantidade: ativo === novoAtivo ? 0 : 1, venda });
      ativo = novoAtivo;
    };

    if (temVenda && baixaDaVenda < 0) {
      const dataVenda = animal.dataVenda!;
      registrarStatus(false, dataVenda < animal.dataAtualizacao ? dataVenda : animal.dataAtualizacao, true);
    }
    else if (historicoAplicado[0]?.origem !== undefined && historicoAplicado[0].origem !== 'ATIVO') {
      registrarStatus(false, animal.dataEntrada);
    }
    for (const [index, mudanca] of historicoAplicado.entries()) {
      const venda = index === baixaDaVenda;
      const data = venda && animal.dataVenda! < mudanca.data ? animal.dataVenda! : mudanca.data;
      registrarStatus(mudanca.destino === 'ATIVO', data, venda);
    }
    registrarStatus(animal.status === 'ATIVO', animal.dataAtualizacao);
  }
  return eventos.sort((a, b) => a.data.localeCompare(b.data));
}

function montarMovimentacao(ano: number, filtroAreaId: AreaId, inscricoes: Inscricao[], eventos: EventoEstoque[]) {
  const inicio = `${ano}-01-01`;
  const fim = `${ano}-12-31`;
  const areas = new Map(inscricoes.map(({areaId, inscricao, areaNome}) => [areaId, {inscricao, areaNome}]));
  const areaConsultada = filtroAreaId === null ? null : areas.get(filtroAreaId)!;
  const movimentos = new Map<string, Quantidades & {
    data: string; inscricao: string; areaNome: string; numeroNotaFiscal: string | null; descricao: string;
    nomeParceiro: string | null;
  }>();
  let saldoInicial = 0;

  for (const { animal, data, tipo, quantidade, entradaInicial, venda } of eventos) {
    // A conferência usa a emissão da nota e conta cada vínculo, mesmo após uma reativação.
    if (!venda && !quantidade) continue;
    const dataLancamento = venda ? animal.dataVenda! : data;
    const areaId = venda ? animal.areaVendaId : entradaInicial ? animal.areaEntradaId : animal.areaId;
    if (dataLancamento > fim || (filtroAreaId !== null && filtroAreaId !== areaId)) continue;
    if (dataLancamento < inicio) {
      saldoInicial += tipo === 'entradas' ? 1 : -1;
      continue;
    }

    const numeroNotaFiscal = venda ? animal.notaVenda : entradaInicial ? animal.notaEntrada : null;
    // Notas de fornecedores diferentes podem ter o mesmo número.
    const referencia = entradaInicial && (!numeroNotaFiscal || !animal.fornecedor)
      ? animal.aquisicaoId ?? animal.id : null;
    const descricao = venda ? 'Venda sem nota' : entradaInicial
      ? {COMPRA: 'Compra sem nota', NASCIMENTO: 'Nascimento', DOACAO: 'Doação'}[animal.origem]
      : tipo === 'entradas' ? 'Reativação' : 'Baixa sem nota';
    const chave = JSON.stringify([dataLancamento, areaId, descricao, numeroNotaFiscal,
      venda ? animal.vendaId : entradaInicial ? animal.fornecedor : null, referencia]);
    const area = (areaId === null ? undefined : areas.get(areaId)) ?? {inscricao: 'Sem inscrição', areaNome: ''};
    const parceiro = venda ? animal.comprador
      : entradaInicial && animal.origem === 'COMPRA' ? animal.fornecedor ?? animal.fornecedorAquisicao : null;
    const movimento = movimentos.get(chave) ?? {
      data: dataLancamento, ...area, numeroNotaFiscal, descricao,
      nomeParceiro: parceiro?.split(/\s+/, 1)[0] || null, entradas: 0, saidas: 0
    };
    movimento[tipo]++;
    movimentos.set(chave, movimento);
  }

  const totais = {entradas: 0, saidas: 0, saldo: saldoInicial};
  const linhas = [...movimentos.values()]
    .sort((a, b) => a.data.localeCompare(b.data) || Number(a.saidas > 0) - Number(b.saidas > 0) ||
      a.inscricao.localeCompare(b.inscricao) || (a.numeroNotaFiscal ?? '').localeCompare(b.numeroNotaFiscal ?? ''))
    .map(movimento => {
      totais.entradas += movimento.entradas;
      totais.saidas += movimento.saidas;
      totais.saldo += movimento.entradas - movimento.saidas;
      return {...movimento, saldo: totais.saldo};
    });

  return {ano, areaConsultada, saldoInicial, linhas, totais};
}

export async function consultarControleAnimais(produtorId: number, dataInicio: string, dataFim: string) {
  const { animais, historico } = await carregarEstoque(produtorId);
  const estoque = new Map<number, Animal>();
  const porDia = new Map<string, EventoEstoque[]>();
  const atualizarEstoque = ({ animal, tipo }: EventoEstoque) => {
    if (tipo === 'entradas') estoque.set(animal.id, animal);
    else estoque.delete(animal.id);
  };
  for (const evento of montarEventosEstoque(animais, historico)) {
    if (evento.quantidade === 0 || evento.data > dataFim) continue;
    if (evento.data < dataInicio) atualizarEstoque(evento);
    else {
      const dia = porDia.get(evento.data) ?? [];
      dia.push(evento);
      porDia.set(evento.data, dia);
    }
  }
  const saldoAnterior = estoque.size;
  const linhas = [...porDia].map(([data, eventos]) => {
    let entradas = 0;
    let saidas = 0;
    for (const evento of eventos) {
      atualizarEstoque(evento);
      if (evento.tipo === 'entradas') entradas++;
      else saidas++;
    }
    const machos: Record<string, number> = {};
    const femeas: Record<string, number> = {};
    const [ano, mes, dia] = data.split('-').map(Number);
    for (const animal of estoque.values()) {
      let faixa = 'Idade não informada';
      if (animal.dataNascimento) {
        const [anoNascimento, mesNascimento, diaNascimento] = animal.dataNascimento.split('-').map(Number);
        const idade = (ano - anoNascimento) * 12 + mes - mesNascimento - Number(dia < diaNascimento);
        faixa = idade <= 12 ? '0 a 12 meses' : idade <= 24 ? '13 a 24 meses' : idade <= 36 ? '25 a 36 meses'
          : idade <= 48 ? '37 a 48 meses' : 'Acima de 48 meses';
      }
      const contagem = animal.sexo === 'M' ? machos : femeas;
      contagem[faixa] = (contagem[faixa] ?? 0) + 1;
    }
    return { data, entradas, saidas, saldo: estoque.size, machos, femeas };
  });
  return { dataInicio, dataFim, saldoAnterior, linhas };
}
