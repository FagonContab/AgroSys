import { RowDataPacket } from 'mysql2/promise';
import { pool } from './database';

type StatusAnimal = 'ATIVO' | 'VENDIDO' | 'MORTO';
type AreaId = number | null;

interface Inscricao extends RowDataPacket {
  areaId: number;
  inscricao: string;
  areaNome: string;
}

interface Animal extends RowDataPacket {
  id: number;
  areaId: AreaId;
  status: StatusAnimal;
  dataEntrada: string;
  atualizadoEm: string;
  dataVenda: string | null;
  areaVendaId: AreaId;
}

interface Evento extends RowDataPacket {
  animalId: number;
  instante: string;
  tipo: 'area' | 'status';
  areaOrigem: AreaId;
  areaDestino: AreaId;
  localizacaoInicial: boolean | number;
  statusDestino: StatusAnimal | null;
}

interface Quantidades {
  entradas: number;
  saidas: number;
}

export async function consultarMovimentacaoAnimais(produtorId: number, ano: number, filtroAreaId: AreaId) {
  const conexao = await pool.getConnection();
  try {
    await conexao.query('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ');
    await conexao.query('START TRANSACTION READ ONLY');
    const [inscricoes] = await conexao.query<Inscricao[]>(`
      SELECT id AS areaId, inscricao, nome AS areaNome FROM areas
      WHERE produtor_id = ? ORDER BY inscricao, id`, [produtorId]);
    if (filtroAreaId !== null && !inscricoes.some(area => area.areaId === filtroAreaId)) {
      await conexao.commit();
      return null;
    }

    const [animais] = await conexao.query<Animal[]>(`
      SELECT a.id, a.area_id AS areaId, a.status, a.atualizado_em AS atualizadoEm,
        CASE a.origem
          WHEN 'NASCIMENTO' THEN COALESCE(a.data_nascimento, DATE(a.criado_em))
          WHEN 'COMPRA' THEN COALESCE(a.data_compra, DATE(a.criado_em))
          ELSE DATE(a.criado_em)
        END AS dataEntrada,
        v.data_emissao AS dataVenda, v.area_id AS areaVendaId
      FROM animais a
      LEFT JOIN venda_animais va ON va.animal_id = a.id
      LEFT JOIN vendas v ON v.id = va.venda_id AND v.produtor_id = a.produtor_id
      WHERE a.produtor_id = ?`, [produtorId]);

    const [eventos] = await conexao.query<Evento[]>(`
      SELECT hp.animal_id AS animalId, hp.movimentado_em AS instante, 'area' AS tipo, hp.id,
        hp.area_origem_id AS areaOrigem, hp.area_destino_id AS areaDestino,
        COALESCE(hp.observacao IN ('Entrada inicial no pasto', 'Entrada por aquisição em lote', 'Posição inicial importada'), 0) AS localizacaoInicial,
        NULL AS statusDestino
      FROM historico_pastos hp JOIN animais a ON a.id = hp.animal_id
      WHERE a.produtor_id = ? AND (NOT (hp.area_origem_id <=> hp.area_destino_id))
      UNION ALL
      SELECT hs.animal_id, hs.alterado_em, 'status', hs.id, NULL, NULL, 0, hs.status_destino
      FROM historico_status hs JOIN animais a ON a.id = hs.animal_id WHERE a.produtor_id = ?
      ORDER BY animalId, instante, tipo, id`, [produtorId, produtorId]);
    await conexao.commit();

    return montarMovimentacao(ano, filtroAreaId, inscricoes, animais, eventos);
  } catch (erro) {
    await conexao.rollback();
    throw erro;
  } finally {
    conexao.release();
  }
}

export function montarMovimentacao(ano: number, filtroAreaId: AreaId, inscricoes: Inscricao[], animais: Animal[], eventos: Evento[]) {
  const inicio = `${ano}-01-01`;
  const fim = `${ano}-12-31`;
  const areas = new Map<AreaId, { areaId: AreaId; inscricao: string; areaNome: string }>(
    inscricoes.map(({areaId, inscricao, areaNome}) => [areaId, {areaId, inscricao, areaNome}])
  );
  areas.set(null, {areaId: null, inscricao: 'Sem inscrição', areaNome: ''});

  const saldos = new Map<AreaId, number>();
  const movimentos = new Map<string, Map<AreaId, Quantidades>>();
  const registrar = (data: string, area: AreaId, tipo: keyof Quantidades) => {
    const areaId = areas.has(area) ? area : null;
    if (data > fim || (filtroAreaId !== null && filtroAreaId !== areaId)) return;
    if (data < inicio) {
      saldos.set(areaId, (saldos.get(areaId) ?? 0) + (tipo === 'entradas' ? 1 : -1));
      return;
    }
    const dia = movimentos.get(data) ?? new Map<AreaId, Quantidades>();
    const quantidades = dia.get(areaId) ?? {entradas: 0, saidas: 0};
    quantidades[tipo]++;
    dia.set(areaId, quantidades);
    movimentos.set(data, dia);
  };

  const eventosPorAnimal = new Map<number, Evento[]>();
  for (const evento of eventos) {
    const historico = eventosPorAnimal.get(evento.animalId) ?? [];
    historico.push(evento);
    eventosPorAnimal.set(evento.animalId, historico);
  }

  for (const animal of animais) {
    const historico = eventosPorAnimal.get(animal.id) ?? [];
    const primeiraArea = historico.find(evento => evento.tipo === 'area');
    const ultimaAlteracao = historico.filter(evento => evento.tipo === 'status').at(-1);
    let areaId = primeiraArea ? (primeiraArea.localizacaoInicial ? primeiraArea.areaDestino : primeiraArea.areaOrigem) : animal.areaId;
    let dataEntradaArea = animal.dataEntrada;
    let ativo = true;

    const alterarStatus = (novoStatus: StatusAnimal, data: string, usarNota: boolean) => {
      const proximoAtivo = novoStatus === 'ATIVO';
      if (proximoAtivo === ativo) return;
      const dataNota = usarNota && animal.areaVendaId === areaId ? animal.dataVenda : null;
      const dataMovimento = dataNota && dataNota >= dataEntradaArea ? dataNota : data;
      registrar(dataMovimento, areaId, proximoAtivo ? 'entradas' : 'saidas');
      if (proximoAtivo) dataEntradaArea = dataMovimento;
      ativo = proximoAtivo;
    };

    registrar(animal.dataEntrada, areaId, 'entradas');
    for (const evento of historico) {
      const dataEvento = evento.instante.slice(0, 10);
      const data = dataEvento < animal.dataEntrada ? animal.dataEntrada : dataEvento;
      if (evento.tipo === 'area') {
        // Transferências de pasto ou inscrição não alteram a data de entrada do animal.
        // A inscrição inicial continua sendo a referência para o movimento de entrada/saída.
        continue;
      } else if (evento.statusDestino) {
        const usarNota = evento === ultimaAlteracao && evento.statusDestino === 'VENDIDO' && animal.status === 'VENDIDO';
        alterarStatus(evento.statusDestino, data, usarNota);
      }
    }

    // Registros antigos de venda podem não ter evento de status, mas têm a data da nota.
    // atualizado_em reflete qualquer edição do cadastro, portanto não é uma data de movimentação.
    if (animal.status === 'VENDIDO' && animal.dataVenda && animal.areaVendaId === areaId) {
      alterarStatus('VENDIDO', animal.dataVenda, true);
    }
  }

  const areasComMovimento = new Set<AreaId>();
  for (const dia of movimentos.values()) for (const areaId of dia.keys()) areasComMovimento.add(areaId);
  const areasExibidas = [...areas.values()].filter(area => filtroAreaId === null
    ? area.areaId !== null || saldos.has(null) || areasComMovimento.has(null)
    : area.areaId === filtroAreaId);
  const saldosIniciais = areasExibidas.map(area => ({...area, saldo: saldos.get(area.areaId) ?? 0}));
  const linhas = [...movimentos.keys()].sort().flatMap(data => {
    const dia = movimentos.get(data)!;
    return areasExibidas.flatMap(area => {
      const quantidades = dia.get(area.areaId);
      if (!quantidades) return [];
      const saldo = (saldos.get(area.areaId) ?? 0) + quantidades.entradas - quantidades.saidas;
      saldos.set(area.areaId, saldo);
      return [{data, ...area, ...quantidades, saldo}];
    });
  });

  return {ano, saldosIniciais, linhas};
}
