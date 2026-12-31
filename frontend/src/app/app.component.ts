import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, HostListener, OnDestroy, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { forkJoin, map, of } from 'rxjs';
import { Animal, EdicaoAnimalRelatorio, NotaEntradaAnimais, OrigemAnimal, Sexo, StatusAnimal } from './animal.model';
import { AnimalService } from './animal.service';
import { AgendaService, EventoAgenda } from './agenda.service';
import { AgendaCalendarioComponent } from './agenda-calendario.component';
import { PesagemAnimaisComponent } from './pesagem-animais.component';
import { Area, Pasto } from './localizacao.model';
import { LocalizacaoService } from './localizacao.service';
import { AquisicoesVendas, ConsolidadoPasto, ControleAnimais, EstoqueInscricao, EstoquePorIdade, HistoricoPasto, MovimentacaoAnimais, MovimentacaoAnimaisLinha } from './relatorio.model';
import { RelatorioService } from './relatorio.service';
import { CategoriaDespesa, ContaBancaria, CriterioDataDre, CustoLocalizacao, DemonstrativoVendas, Dre, DreAnalise, ExtratoBancario, FinanceiroService, FornecedorCliente, Lancamento, MovimentoGado, ResultadoInscricoes, TituloFinanceiro } from './financeiro.service';
import { createWorker, Worker } from 'tesseract.js';
import * as pdfjsLib from 'pdfjs-dist';
import { Venda, VendaService } from './venda.service';
import { MoedaDirective } from './moeda.directive';
import { AnoQuatroDirective } from './ano-quatro.directive';
import { AuthService, ClientePlataforma, PerfilUsuario, ProdutorAcesso, Sessao, UsuarioProdutor } from './auth.service';
import { PdfReportService } from './pdf-report.service';

pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

const FAIXAS_IDADE = [
  { limite: 12, rotulo: '0 a 12 meses' },
  { limite: 24, rotulo: '13 a 24 meses' },
  { limite: 36, rotulo: '25 a 36 meses' },
  { limite: 48, rotulo: '37 a 48 meses' },
  { limite: Infinity, rotulo: 'Acima de 48 meses' }
];
const IDADE_NAO_INFORMADA = 'Idade não informada';
const formatoValorRelatorio = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

interface VinculoGadoFormulario extends Pick<MovimentoGado, 'tipo' | 'id'> {
  descricao: string;
  dataEmissao: string;
}

interface FinanceiroVenda {
  venda: Venda;
  lancamentos: Lancamento[];
  carregando: boolean;
  erro: string;
}

interface SelecaoVinculoGado {
  descricao: string;
  atual: VinculoGadoFormulario | null;
  dataEmissao: string;
  movimentos: MovimentoGado[];
  selecionado: MovimentoGado | null;
  carregando: boolean;
  erro: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MoedaDirective, AnoQuatroDirective, AgendaCalendarioComponent, PesagemAnimaisComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy {
  private animaisEstoque: Animal[] = [];
  private consultaAnimais = 0;
  private readonly destroyRef = inject(DestroyRef);
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(AnimalService);
  private readonly localizacaoService = inject(LocalizacaoService);
  private readonly relatorioService = inject(RelatorioService);
  private readonly financeiroService = inject(FinanceiroService);
  private readonly pdfReportService = inject(PdfReportService);
  private readonly agendaService = inject(AgendaService);
  private readonly vendaService = inject(VendaService);
  private readonly authService=inject(AuthService);
  private workerNotaFiscal: Promise<Worker> | null = null;
  private atualizacaoAutomaticaId: ReturnType<typeof setInterval> | null = null;
  private fechamentoMenuId:ReturnType<typeof setTimeout>|null=null;
  private readonly atualizarAoFocar = () => this.atualizarTudo();
  private ultimaDataEmissaoLancamento = this.dataLocalHoje();

  animais: Animal[] = [];
  sessao:Sessao|null=null; verificandoSessao=true; erroLogin=''; mensagemLogin=''; entrando=false; senhaVisivel=false; recuperandoSenha=false; produtoresLogin:ProdutorAcesso[]=[]; produtorLoginId:number|null=null; usuariosProdutor:UsuarioProdutor[]=[]; erroUsuarios=''; mensagemUsuarios='';
  perfilUsuario:PerfilUsuario|null=null; clientesPlataforma:ClientePlataforma[]=[]; clienteUsuariosAberto:ClientePlataforma|null=null;clienteEditando:ClientePlataforma|null=null;usuariosCliente:UsuarioProdutor[]=[];carregandoUsuariosCliente=false;salvandoCliente=false;erroUsuariosCliente=''; erroPerfil='';mensagemPerfil='';erroClientes='';mensagemClientes='';editandoUsuarioId:number|null=null;senhaUsuarioId:number|null=null;
  readonly formularioLogin=this.fb.nonNullable.group({login:['',Validators.required],senha:['',Validators.required]});
  readonly formularioUsuario=this.fb.nonNullable.group({nome:['',Validators.required],login:['',Validators.required],email:['',[Validators.required,Validators.email]],senha:['',[Validators.required,Validators.minLength(8)]],perfil:['USUARIO' as 'ADMIN'|'USUARIO',Validators.required]});
  readonly formularioEditarUsuario=this.fb.nonNullable.group({nome:['',Validators.required],email:['',[Validators.required,Validators.email]],perfil:['USUARIO' as 'ADMIN'|'USUARIO',Validators.required],ativo:[true]});
  readonly formularioSenhaUsuario=this.fb.nonNullable.group({novaSenha:['',[Validators.required,Validators.minLength(8)]]});
  readonly formularioPerfil=this.fb.nonNullable.group({nome:['',Validators.required],email:['',[Validators.required,Validators.email]]});
  readonly formularioSenha=this.fb.nonNullable.group({senhaAtual:['',Validators.required],novaSenha:['',[Validators.required,Validators.minLength(8)]],confirmacao:['',Validators.required]});
  readonly formularioCliente=this.fb.nonNullable.group({nome:['',Validators.required],tipoPessoa:['PF' as 'PF'|'PJ',Validators.required],cpfCnpj:['',Validators.required],nomeFantasia:[''],dataNascimento:[''],dataAbertura:[''],inscricaoEstadual:[''],telefone:[''],whatsapp:[''],email:['',Validators.email],emailFinanceiro:['',Validators.email],responsavelNome:[''],responsavelCpf:[''],responsavelTelefone:[''],responsavelEmail:['',Validators.email],cep:[''],logradouro:[''],numero:[''],complemento:[''],bairro:[''],cidade:[''],uf:[''],diaVencimento:[null as number|null,[Validators.min(1),Validators.max(31)]],plano:[''],valorMensal:[null as number|null,Validators.min(0)],inicioContrato:[''],fimContrato:[''],formaPagamento:[''],observacoes:[''],adminNome:['',Validators.required],login:['',Validators.required],adminEmail:['',[Validators.required,Validators.email]],senha:['',[Validators.required,Validators.minLength(8)]]});
  readonly formularioEditarCliente=this.fb.nonNullable.group({nome:['',Validators.required],tipoPessoa:['PF' as 'PF'|'PJ',Validators.required],cpfCnpj:['',Validators.required],nomeFantasia:[''],dataNascimento:[''],dataAbertura:[''],inscricaoEstadual:[''],telefone:[''],whatsapp:[''],email:['',Validators.email],emailFinanceiro:['',Validators.email],responsavelNome:[''],responsavelCpf:[''],responsavelTelefone:[''],responsavelEmail:['',Validators.email],cep:[''],logradouro:[''],numero:[''],complemento:[''],bairro:[''],cidade:[''],uf:[''],diaVencimento:[null as number|null,[Validators.min(1),Validators.max(31)]],plano:[''],valorMensal:[null as number|null,Validators.min(0)],inicioContrato:[''],fimContrato:[''],formaPagamento:[''],observacoes:['']});
  busca = '';
  filtroAquisicaoInicio = '';
  filtroAquisicaoFim = '';
  filtroAquisicaoInicioAplicado = '';
  filtroAquisicaoFimAplicado = '';
  filtroPastoCadastro: number | null = null;
  filtroPastoCadastroAplicado: number | null = null;
  editandoId: number | null = null;
  exibindoFormularioAnimal = false;
  carregando = false;
  salvando = false;
  tentouSalvar = false;
  mensagem = '';
  erro = '';
  mensagemLote = '';
  erroLote = '';
  lendoNotaFiscal = false;
  lendoNotaFiscalVenda=false; arquivoNotaFiscalVenda=''; progressoNotaVenda='';
  arquivoNotaFiscal = '';
  progressoLeituraNota = '';
  rascunhosLote: { id: string; notaId?: string; criadoEm: string; arquivo: string; dados: Record<string, string | number | boolean | null> }[] = [];
  rascunhoLoteAtualId: string | null = null;
  itemLoteSalvoId: string | null = null;
  private notaLoteAtualId: string | undefined;
  loteEditandoIds: number[] = [];
  buscaLoteCadastrado = '';
  erroFinanceiro = '';
  mensagemFinanceiro = '';
  editandoLancamentoId: number | null = null;
  exibindoFormularioLancamento = false;
  lancamentoVisualizadoId: number | null = null;
  areas: Area[] = [];
  pastosDisponiveis: Pasto[] = [];
  catalogoPastos:Pasto[]=[];
  editandoAreaId: number | null = null;
  editandoPastoId: number | null = null;
  exibindoFormularioPasto = false;
  consolidado: ConsolidadoPasto[] = [];
  historico: HistoricoPasto[] = [];
  filtroRelatorio = { areaId: null as number | null, dataInicio: '', dataFim: '' };
  gerandoPdfPastos = false;
  erroRelatorioPastos = '';
  private consultaPastos = 0;
  relatorioAnimaisVisivel = false;
  animalEdicaoRelatorio: Animal | null = null;
  salvandoAnimalRelatorio = false;
  erroEdicaoAnimalRelatorio = '';
  filtroStatusAnimaisRelatorio:'ATIVO'|'VENDIDO'|'TODOS'='ATIVO';
  filtroSexoAnimaisRelatorio: Sexo | '' = '';
  filtroFaixaIdadeAnimaisRelatorio = '';
  filtroInscricaoAnimaisRelatorio: number | null = null;
  readonly opcoesFaixaIdade = [...FAIXAS_IDADE.map(({ rotulo }) => rotulo), IDADE_NAO_INFORMADA];
  paginaAtiva: 'inicio' | 'agenda' | 'vendas' | 'consulta-saidas' | 'consulta-entradas' | 'meu-perfil' | 'produtor-usuarios' | 'plataforma-clientes' | 'cadastro-animais' | 'cadastro-lote' | 'cadastro-localizacoes' | 'cadastro-pastos' | 'transferencia-pastos' | 'relatorio-pastos' | 'relatorio-animais' | 'controle-animais' | 'movimentacao-animais' | 'estoque-inscricao' | 'pesagem-animais' | 'financeiro-contas' | 'financeiro-lancamentos' | 'financeiro-investimentos' | 'financeiro-fluxo' | 'financeiro-extrato' | 'financeiro-dre' | 'financeiro-demonstrativo-vendas' | 'financeiro-resultado-inscricao' | 'financeiro-trava' = 'inicio';
  contasBancarias: ContaBancaria[] = [];
  editandoContaId: number | null = null;
  dataTravaFinanceira=''; travaFinanceiraAtual:string|null=null; salvandoTrava=false;
  categoriasDespesa: CategoriaDespesa[] = [];
  fornecedoresClientes:FornecedorCliente[]=[]; modalFornecedorClienteAberto=false; editandoFornecedorClienteId:number|null=null;
  selecaoVinculoGado: SelecaoVinculoGado | null = null;
  financeiroVenda: FinanceiroVenda | null = null;
  private vinculoGadoOriginal: VinculoGadoFormulario | null = null;
  private vinculoGadoPendente: VinculoGadoFormulario | null | undefined;
  readonly formularioFornecedorCliente=this.fb.nonNullable.group({nome:['',Validators.required],documento:[''],telefone:[''],endereco:[''],cliente:[false],fornecedor:[true],ativo:[true]});
  novaCategoriaDespesa = '';
  novaSubcategoriaDespesa = '';
  novaCategoriaReceita=false;
  novaCategoriaDespesaMarcador=true;
  modalCategoriaDespesaAberto=false;
  modoCategoriaDespesa:'CRIAR'|'EDITAR'='CRIAR';
  editandoCategoriaDespesaId:number|null=null;
  categoriaDespesaSelecionadaId:number|null=null;
  subcategoriaDespesaSelecionadaId:number|null=null;
  ordenacaoLancamentos: 'dataVencimento'|'dataLancamento'|'dataEfetivacao'|'valor' = 'dataVencimento';
  direcaoLancamentos: 'asc'|'desc' = 'asc';
  filtroSituacaoMovimentos:'TODOS'|'PAGOS'|'A_PAGAR'='A_PAGAR';
  valoresDashboardVisiveis=false;
  filtroMovimento={texto:'',fornecedor:'',tipo:'TODOS',categoria:'',subcategoria:'',dataInicio:'',dataFim:'',valorMinimo:null as number|null,valorMaximo:null as number|null};
  tentouSalvarLancamento=false;
  lancamentosFinanceiros: Lancamento[] = [];
  todosLancamentosFinanceiros:Lancamento[]=[];
  custosLocalizacao: CustoLocalizacao[] = [];
  titulosFinanceiros: TituloFinanceiro[] = [];
  filtroFluxoInicio = this.dataLocalHoje();
  filtroFluxoFim = this.fimPeriodoPadrao(this.filtroFluxoInicio);
  periodoFluxoInicio = this.filtroFluxoInicio;
  periodoFluxoFim = this.filtroFluxoFim;
  filtroExtratoContaId: number | null = null;
  filtroExtratoInicio = `${this.dataLocalHoje().slice(0, 7)}-01`;
  filtroExtratoFim = this.dataLocalHoje();
  extratoBancario: ExtratoBancario | null = null;
  carregandoExtrato = false;
  filtroDreInicio = `${this.dataLocalHoje().slice(0, 7)}-01`;
  filtroDreFim = this.dataLocalHoje();
  filtroDreMes=this.dataLocalHoje().slice(0,7); criterioDataDre:CriterioDataDre='PAGAMENTO'; dreAnalise:DreAnalise|null=null; carregandoDreAnalise=false;
  dre: Dre | null = null;
  filtroDemonstrativoInicio=`${this.dataLocalHoje().slice(0,7)}-01`;filtroDemonstrativoFim=this.dataLocalHoje();filtroDemonstrativoAreaId:number|null=null;demonstrativoVendas:DemonstrativoVendas|null=null;carregandoDemonstrativo=false;erroDemonstrativo='';
  filtroResultadoInicio=`${this.dataLocalHoje().slice(0,7)}-01`;filtroResultadoFim=this.dataLocalHoje();precoKgResultado:number|null=null;resultadoInscricoes:ResultadoInscricoes|null=null;carregandoResultadoInscricoes=false;erroResultadoInscricoes='';
  carregandoDre = false;
  exibirPendenciasAnteriores=false;
  localizacaoFinanceiraAberta = '';
  animaisCusto: Animal[] = [];
  areaExpandidaId: number | null = null;
  animaisArea: Animal[] = [];
  carregandoAnimaisArea = false;
  pastoRelatorioExpandidoId: string | null = null;
  animaisPastoRelatorio: Animal[] = [];
  carregandoAnimaisPastoRelatorio = false;
  animalVisualizadoId: number | null = null;
  lotesAbertos = new Set<string>();
  historicoVisivel = false;
  graficoAquisicoesVendas: AquisicoesVendas[] = [];
  filtroControleInicio=`${this.dataLocalHoje().slice(0,7)}-01`; filtroControleFim=this.dataLocalHoje(); controleAnimais:ControleAnimais|null=null; carregandoControle=false; erroControle='';
  filtroMovimentacaoAno: number | null = new Date().getFullYear();
  filtroMovimentacaoAreaId: number | null = null;
  movimentacaoAnimais: MovimentacaoAnimais | null = null;
  mesesMovimentacao: {nome: string; linhas: MovimentacaoAnimaisLinha[]}[] = [];
  carregandoMovimentacao = false;
  erroMovimentacao = '';
  private consultaMovimentacao = 0;
  exibirControleFaixas=false;
  localOrigemTransferencia = '';
  filtroFaixaIdadeTransferencia = '';
  filtroSexoTransferencia: Sexo | '' = '';
  localDestinoTransferencia = '';
  animaisSelecionadosTransferencia = new Set<number>();
  transferindo = false;
  eventosAgenda:EventoAgenda[]=[]; eventoAgendaEditandoId:number|null=null; exibindoFormularioAgenda=false; exibindoCalendarioAgenda=false;
  vendas:Venda[]=[]; editandoVendaId:number|null=null; animaisSelecionadosVenda=new Set<number>(); salvandoVenda=false; erroVenda=''; mensagemVenda='';
  filtroSaidas = { notaFiscal: '', inicio: '', fim: '' };
  filtroEntradas = { notaFiscal: '', inicio: '', fim: '' };
  private filtroEntradasAplicado = { ...this.filtroEntradas };
  private consultaEntradas = 0;
  notasEntrada: NotaEntradaAnimais[] = [];
  carregandoEntradas = false;
  erroEntradas = '';
  private periodoSaidas = { inicio: '', fim: '' };
  erroPeriodoSaidas = '';
  erroCarregarVendas = '';
  carregandoVendas = false;
  private consultaVendas = 0;
  baixaVendaRealizada=false;
  quantidadeNotaVenda:number|null=null; vendedorNotaVenda=''; tentouSalvarVenda=false;
  rascunhosVenda:{id:string;arquivo:string;criadoEm:string;quantidade:number|null;vendedor:string;dados:ReturnType<AppComponent['formularioVenda']['getRawValue']>}[]=[];rascunhoVendaAtualId:string|null=null;
  readonly formularioAgenda=this.fb.group({titulo:['',Validators.required],descricao:[''],dataEvento:['',Validators.required],prioridade:['MEDIA',Validators.required],recorrencia:['NENHUMA',Validators.required],antecedenciaMinutos:[1440,[Validators.required,Validators.min(0)]]});

  get tituloPagina(): string {
    const titulos: Record<typeof this.paginaAtiva, string> = {
      inicio: 'Visão geral do rebanho',
      agenda: 'Agenda e Lembretes',
      vendas: 'Vendas e baixa de animais',
      'consulta-saidas': 'Consulta de saídas',
      'consulta-entradas': 'Consulta de entradas',
      'meu-perfil':'Meu Perfil',
      'produtor-usuarios':'Usuários do Produtor',
      'plataforma-clientes':'Administração de Clientes',
      'cadastro-animais': 'Cadastro de Animais',
      'cadastro-lote': 'Aquisição de Lote',
      'transferencia-pastos': 'Transferência de Gado entre Pastos',
      'cadastro-localizacoes': 'Cadastro de Inscrições',
      'cadastro-pastos': 'Cadastro de Pastos',
      'relatorio-pastos': 'Estoque de Gado por Pasto',
      'relatorio-animais': 'Animais Cadastrados',
      'controle-animais': 'Controle de Animais',
      'movimentacao-animais': 'Entrada e Saída de Animais',
      'estoque-inscricao': 'Estoque por Inscrição',
      'pesagem-animais': 'Pesagem de Animais',
      'financeiro-lancamentos': 'Lançamentos Financeiros',
      'financeiro-investimentos': 'Investimentos por Área e Pasto',
      'financeiro-contas': 'Contas Bancárias',
      'financeiro-fluxo': 'Fluxo de Caixa',
      'financeiro-extrato': 'Extrato Bancário',
      'financeiro-dre': 'DRE'
      ,'financeiro-demonstrativo-vendas':'Demonstrativo de vendas'
      ,'financeiro-resultado-inscricao':'Resultado por Inscrição'
      ,'financeiro-trava':'Trava Financeira'
    };
    return titulos[this.paginaAtiva];
  }

  get subtituloPagina(): string {
    const subtitulos: Record<typeof this.paginaAtiva, string> = {
      inicio: 'Acompanhe os principais indicadores da sua propriedade.',
      agenda: 'Organize eventos, procedimentos e atividades importantes.',
      vendas: 'Emita a venda, baixe os brincos e gere os valores a receber.',
      'consulta-saidas': 'Consulte as vendas com animais baixados pela data de emissão da nota.',
      'consulta-entradas': 'Consulte as compras de animais por número da nota fiscal e data de aquisição.',
      'meu-perfil':'Atualize seus dados pessoais e sua senha de acesso.',
      'produtor-usuarios':'Cadastre as pessoas que podem acessar os dados deste produtor.',
      'plataforma-clientes':'Cadastre e gerencie os clientes da plataforma.',
      'cadastro-animais': 'Registre e acompanhe os animais da sua propriedade.',
      'cadastro-lote': 'Cadastre vários animais em sequência pelo peso médio.',
      'transferencia-pastos': 'Selecione os animais e mova todos para um novo pasto.',
      'cadastro-localizacoes': 'Organize as áreas, inscrições e pastos da propriedade.',
      'cadastro-pastos': 'Crie e gerencie os pastos da propriedade.',
      'relatorio-pastos': 'Consulte o rebanho por inscrição, área e pasto.',
      'relatorio-animais': 'Consulte todos os animais cadastrados no rebanho.',
      'controle-animais': 'Acompanhe diariamente entradas, saídas e o saldo do rebanho.',
      'movimentacao-animais': 'Confira as entradas, as saídas e o saldo de animais por lançamento.',
      'estoque-inscricao': 'Consulte o gado de cada inscrição por sexo e faixa de idade.',
      'pesagem-animais': 'Registre pesagens e acompanhe a evolução individual ou por lote.',
      'financeiro-lancamentos': 'Registre receitas, despesas e contas bancárias.',
      'financeiro-investimentos': 'Consulte os investimentos consolidados por área e pasto.',
      'financeiro-contas': 'Cadastre e consulte as contas bancárias da propriedade.',
      'financeiro-fluxo': 'Acompanhe valores a pagar, a receber e o saldo projetado.',
      'financeiro-extrato': 'Consulte entradas, saídas e saldo bancário por período.',
      'financeiro-dre': 'Analise receitas, despesas e o resultado do período.'
      ,'financeiro-demonstrativo-vendas':'Consulte o resultado de cada animal vendido.'
      ,'financeiro-resultado-inscricao':'Compare resultado realizado e potencial de venda entre as inscrições.'
      ,'financeiro-trava':'Bloqueie alterações financeiras anteriores à data definida.'
    };
    return subtitulos[this.paginaAtiva];
  }

  readonly formularioArea = this.fb.nonNullable.group({ nome: ['', Validators.required], inscricao: ['', Validators.required] });
  readonly formularioPasto = this.fb.group({ areaIds: [[] as number[], Validators.required], nome: ['', Validators.required], capacidade: [null as number | null, Validators.min(1)], linkGps: ['', [Validators.maxLength(2048),Validators.pattern(/^https?:\/\/.+/i)]], areaHa: [null as number|null,Validators.min(0.0001)], observacoes: ['',Validators.maxLength(5000)] });
  readonly formularioLote = this.fb.group({
    quantidade: [null as number | null, [Validators.required, Validators.min(1), Validators.max(1000)]],
    prefixoBrinco: ['', Validators.required], numeroInicial: [1, [Validators.required, Validators.min(1)]],
    nome: ['', Validators.maxLength(100)],
    especie: ['Bovino', Validators.required], raca: [''], sexo: ['F' as Sexo, Validators.required],
    dataNascimento: [''], dataCompra: [''], financeiroPendente: [true], dataVencimentoCompra: [''],
    contaPagamentoId: [null as number | null],
    valorCompra: [null as number | null, [Validators.min(0.01), Validators.max(9999999999.99)]],
    valorItem: [null as number | null, [Validators.required, Validators.min(0.01), Validators.max(9999999999.99)]],
    fornecedor: ['', [Validators.required, Validators.maxLength(150)]], numeroNotaFiscal: ['', Validators.maxLength(60)],
    pesoMedio: [null as number | null, [Validators.required, Validators.min(0.01)]],
    status: ['ATIVO' as StatusAnimal, Validators.required],
    valorVenda: [null as number | null], contaBancariaId: [null as number | null],
    areaProprietarioId:[null as number|null,Validators.required],pastoId: [null as number | null, Validators.required], observacoes: ['', Validators.maxLength(2000)]
  });
  readonly formularioConta = this.fb.group({ nome:['',Validators.required], banco:['',Validators.required], agencia:[''], conta:[''], saldoInicial:[0], principal:[false] });
  readonly formularioLancamento = this.fb.group({ contaBancariaId:[null as number|null,Validators.required], tipo:['SAIDA',Validators.required], categoria:['',Validators.required], subcategoria:['',[Validators.required,Validators.maxLength(100)]], descricao:[''], fornecedorClienteId:[null as number|null,Validators.required], valor:[null as number|null,[Validators.required,Validators.min(.01)]], dataLancamento:[this.dataLocalHoje(),Validators.required], dataVencimento:['',Validators.required], dataEfetivacao:[''], recorrente:[false], quantidadeParcelas:[1,[Validators.required,Validators.min(1),Validators.max(120)]], areaId:[null as number|null], pastoId:[null as number|null] });
  readonly formularioTitulo = this.fb.group({ tipo:['PAGAR',Validators.required], fornecedor:['',Validators.required], dataVencimento:['',Validators.required], valor:[null as number|null,[Validators.required,Validators.min(.01)]] });
  readonly formularioVenda=this.fb.group({areaId:[null as number|null,Validators.required],numeroNotaFiscal:['',Validators.required],compradorNome:['',Validators.required],compradorDocumento:['',Validators.required],compradorTelefone:[''],compradorEndereco:[''],dataEmissao:[this.dataLocalHoje(),Validators.required],valorTotal:[null as number|null,[Validators.required,Validators.min(.01)]],dataPrimeiroVencimento:[this.dataLocalHoje(),Validators.required],quantidadeParcelas:[1,[Validators.min(1),Validators.max(120)]],contaBancariaId:[null as number|null],observacoes:['']});

  readonly formulario = this.fb.nonNullable.group({
    brinco: ['', [Validators.required, Validators.maxLength(30)]],
    nome: ['', Validators.maxLength(100)],
    especie: ['Bovino', [Validators.required, Validators.maxLength(50)]],
    raca: ['', Validators.maxLength(80)],
    sexo: ['F' as Sexo, Validators.required],
    origem: ['COMPRA' as OrigemAnimal, Validators.required],
    dataNascimento: [''],
    dataCompra: [''], dataVencimentoCompra: ['', Validators.required],
    contaPagamentoId: [null as number | null, Validators.required],
    valorCompra: [null as number | null, [Validators.required, Validators.min(0.01), Validators.max(9999999999.99)]],
    fornecedor: ['', [Validators.required, Validators.maxLength(150)]],
    numeroNotaFiscal: ['', Validators.maxLength(60)],
    peso: [null as number | null, [Validators.min(0.01), Validators.max(99999999.99)]],
    status: ['ATIVO' as StatusAnimal, Validators.required],
    areaId: [null as number | null, Validators.required],
    pastoId: [null as number | null, Validators.required],
    valorVenda: [null as number | null], contaBancariaId: [null as number | null],
    observacoes: ['', Validators.maxLength(2000)]
  });

  readonly formularioAnimalRelatorio = this.fb.nonNullable.group({
    sexo: ['F' as Sexo, Validators.required],
    idade: [null as number | null, Validators.min(0)],
    peso: [null as number | null, [Validators.min(0.01), Validators.max(99999999.99)]],
    areaId: [null as number | null],
    pastoId: [null as number | null]
  });

  ngOnInit(): void {
    this.alterarOrigemAnimal();
    this.formularioLogin.controls.login.setValue(localStorage.getItem('agrosys-ultimo-login')??'');
    this.carregarRascunhosLote();
    try{this.rascunhosVenda=JSON.parse(localStorage.getItem('agrosys-vendas-pendentes')||'[]');}catch{this.rascunhosVenda=[];}
    this.atualizarConfirmacaoFinanceira();
    this.authService.sessao().subscribe({next:s=>{this.sessao=s;this.verificandoSessao=false;this.iniciarAplicacaoAutenticada();},error:()=>this.verificandoSessao=false});
  }

  private iniciarAplicacaoAutenticada():void{
    this.filtroPastoCadastro = null;
    this.filtroPastoCadastroAplicado = null;
    this.consultaPastos++;
    this.gerandoPdfPastos = false;
    this.erroRelatorioPastos = '';
    this.animaisEstoque = [];
    this.consultaEntradas++;
    this.filtroEntradas = { notaFiscal: '', inicio: '', fim: '' };
    this.filtroEntradasAplicado = { ...this.filtroEntradas };
    this.notasEntrada = [];
    this.carregandoEntradas = false;
    this.erroEntradas = '';
    if (window.location.hash === '#relatorio-animais') {
      this.paginaAtiva = 'relatorio-animais';
      this.filtroStatusAnimaisRelatorio = 'ATIVO';
      this.relatorioAnimaisVisivel = true;
    } else if (window.location.hash === '#transferencia-pastos') {
      this.paginaAtiva = 'transferencia-pastos';
    } else if (window.location.hash === '#financeiro-lancamentos') {
      this.paginaAtiva = 'financeiro-lancamentos';
    } else if (window.location.hash === '#consulta-entradas') {
      this.paginaAtiva = 'consulta-entradas';
      this.buscarEntradas();
    } else if (window.location.hash === '#movimentacao-animais') {
      this.paginaAtiva = 'movimentacao-animais';
    }
    this.consultaMovimentacao++;
    this.filtroMovimentacaoAno = new Date().getFullYear();
    this.filtroMovimentacaoAreaId = null;
    this.movimentacaoAnimais = null;
    if (this.paginaAtiva === 'movimentacao-animais') this.consultarMovimentacaoAnimais();
    this.ultimaDataEmissaoLancamento=this.dataLocalHoje();
    this.formularioLancamento.controls.dataLancamento.setValue(this.ultimaDataEmissaoLancamento);
    this.atualizarTudo();
    window.addEventListener('focus', this.atualizarAoFocar);
    this.atualizacaoAutomaticaId = setInterval(() => this.atualizarTudo(), 60000);
  }

  entrar():void{if(this.formularioLogin.invalid){this.formularioLogin.markAllAsTouched();return;}if(this.produtoresLogin.length&&!this.produtorLoginId){this.erroLogin='Selecione o cliente que deseja acessar.';return;}this.entrando=true;this.erroLogin='';this.mensagemLogin='';const v=this.formularioLogin.getRawValue();this.authService.login(v.login,v.senha,this.produtorLoginId).subscribe({next:s=>{localStorage.setItem('agrosys-ultimo-login',s.usuario.login);this.sessao=s;this.entrando=false;this.produtoresLogin=[];this.produtorLoginId=null;this.formularioLogin.reset({login:s.usuario.login,senha:''});this.iniciarAplicacaoAutenticada();},error:(e:HttpErrorResponse)=>{const produtores=Array.isArray(e.error?.produtores)?e.error.produtores as ProdutorAcesso[]:[];if(e.status===409&&produtores.length){this.produtoresLogin=produtores;this.produtorLoginId=produtores[0].id;this.erroLogin='Este usuário possui acesso a mais de um cliente. Selecione qual deseja acessar.';}else{this.produtoresLogin=[];this.produtorLoginId=null;this.erroLogin=this.mensagemApi(e,'Não foi possível entrar.');}this.entrando=false;}});}
  solicitarNovaSenha():void{const login=this.formularioLogin.controls.login.value.trim();if(!login){this.erroLogin='Informe seu login para solicitar uma nova senha.';return;}this.recuperandoSenha=true;this.erroLogin='';this.mensagemLogin='';this.authService.esqueciSenha(login).subscribe({next:r=>{this.mensagemLogin=r.mensagem;this.recuperandoSenha=false;},error:(e:HttpErrorResponse)=>{this.erroLogin=this.mensagemApi(e,'Não foi possível solicitar uma nova senha.');this.recuperandoSenha=false;}});}
  sair():void{this.authService.logout().subscribe({next:()=>{this.sessao=null;this.paginaAtiva='inicio';this.usuariosProdutor=[];if(this.atualizacaoAutomaticaId){clearInterval(this.atualizacaoAutomaticaId);this.atualizacaoAutomaticaId=null;}window.removeEventListener('focus',this.atualizarAoFocar);}});}
  carregarUsuariosProdutor():void{if(this.sessao?.perfil!=='ADMIN')return;this.authService.usuarios().subscribe({next:d=>this.usuariosProdutor=d,error:(e:HttpErrorResponse)=>this.erroUsuarios=this.mensagemApi(e,'Não foi possível carregar os usuários.')});}
  salvarUsuarioProdutor():void{if(this.formularioUsuario.invalid){this.formularioUsuario.markAllAsTouched();return;}this.erroUsuarios='';this.mensagemUsuarios='';this.authService.criarUsuario(this.formularioUsuario.getRawValue()).subscribe({next:()=>{this.mensagemUsuarios='Usuário criado com acesso ao produtor.';this.formularioUsuario.reset();this.carregarUsuariosProdutor();},error:(e:HttpErrorResponse)=>this.erroUsuarios=this.mensagemApi(e,'Não foi possível criar o usuário. Verifique se o login já existe.')});}
  editarUsuario(usuario:UsuarioProdutor):void{this.editandoUsuarioId=usuario.id;this.senhaUsuarioId=null;this.formularioEditarUsuario.setValue({nome:usuario.nome,email:usuario.email??'',perfil:usuario.perfil,ativo:usuario.ativo});}
  cancelarEdicaoUsuario():void{this.editandoUsuarioId=null;this.formularioEditarUsuario.reset();}
  salvarEdicaoUsuario():void{if(!this.editandoUsuarioId||this.formularioEditarUsuario.invalid){this.formularioEditarUsuario.markAllAsTouched();return;}this.erroUsuarios='';this.authService.atualizarUsuario(this.editandoUsuarioId,this.formularioEditarUsuario.getRawValue()).subscribe({next:()=>{this.mensagemUsuarios='Usuário atualizado com sucesso.';this.cancelarEdicaoUsuario();this.carregarUsuariosProdutor();},error:(e:HttpErrorResponse)=>this.erroUsuarios=this.mensagemApi(e,'Não foi possível atualizar o usuário.')});}
  abrirRedefinicaoSenha(usuario:UsuarioProdutor):void{this.senhaUsuarioId=usuario.id;this.editandoUsuarioId=null;this.formularioSenhaUsuario.reset();}
  redefinirSenhaUsuario():void{if(!this.senhaUsuarioId||this.formularioSenhaUsuario.invalid){this.formularioSenhaUsuario.markAllAsTouched();return;}this.authService.redefinirSenhaUsuario(this.senhaUsuarioId,this.formularioSenhaUsuario.controls.novaSenha.value).subscribe({next:r=>{this.mensagemUsuarios=r.mensagem;this.senhaUsuarioId=null;this.formularioSenhaUsuario.reset();},error:(e:HttpErrorResponse)=>this.erroUsuarios=this.mensagemApi(e,'Não foi possível redefinir a senha.')});}
  carregarPerfil():void{this.authService.perfil().subscribe({next:p=>{this.perfilUsuario=p;this.formularioPerfil.setValue({nome:p.nome,email:p.email??''});},error:(e:HttpErrorResponse)=>this.erroPerfil=this.mensagemApi(e,'Não foi possível carregar o perfil.')});}
  salvarPerfil():void{if(this.formularioPerfil.invalid){this.formularioPerfil.markAllAsTouched();return;}this.erroPerfil='';this.authService.atualizarPerfil(this.formularioPerfil.getRawValue()).subscribe({next:()=>{this.mensagemPerfil='Perfil atualizado com sucesso.';if(this.sessao)this.sessao={...this.sessao,usuario:{...this.sessao.usuario,nome:this.formularioPerfil.controls.nome.value}};},error:(e:HttpErrorResponse)=>this.erroPerfil=this.mensagemApi(e,'Não foi possível atualizar o perfil.')});}
  alterarMinhaSenha():void{const v=this.formularioSenha.getRawValue();if(this.formularioSenha.invalid){this.formularioSenha.markAllAsTouched();return;}if(v.novaSenha!==v.confirmacao){this.erroPerfil='A confirmação da nova senha não confere.';return;}this.erroPerfil='';this.authService.alterarSenha(v.senhaAtual,v.novaSenha).subscribe({next:r=>{this.mensagemPerfil=r.mensagem;this.formularioSenha.reset();},error:(e:HttpErrorResponse)=>this.erroPerfil=this.mensagemApi(e,'Não foi possível alterar a senha.')});}
  carregarClientes():void{if(!this.sessao?.administradorPlataforma)return;this.authService.clientes().subscribe({next:d=>this.clientesPlataforma=d,error:(e:HttpErrorResponse)=>this.erroClientes=this.mensagemApi(e,'Não foi possível carregar os clientes.')});}
  abrirUsuariosCliente(cliente:ClientePlataforma):void{this.clienteUsuariosAberto=cliente;this.usuariosCliente=[];this.erroUsuariosCliente='';this.carregandoUsuariosCliente=true;this.authService.usuariosCliente(cliente.id).subscribe({next:d=>{this.usuariosCliente=d;this.carregandoUsuariosCliente=false;},error:(e:HttpErrorResponse)=>{this.erroUsuariosCliente=this.mensagemApi(e,'Não foi possível carregar os usuários deste produtor.');this.carregandoUsuariosCliente=false;}});}
  fecharUsuariosCliente():void{this.clienteUsuariosAberto=null;this.usuariosCliente=[];this.erroUsuariosCliente='';this.carregandoUsuariosCliente=false;}
  salvarCliente():void{if(this.formularioCliente.invalid){this.formularioCliente.markAllAsTouched();this.erroClientes='Revise os campos obrigatórios e os e-mails informados.';return;}this.erroClientes='';this.salvandoCliente=true;this.authService.criarCliente(this.formularioCliente.getRawValue()).subscribe({next:()=>{this.mensagemClientes='Cliente e administrador criados com sucesso.';this.formularioCliente.reset({tipoPessoa:'PF'});this.salvandoCliente=false;this.carregarClientes();},error:(e:HttpErrorResponse)=>{this.erroClientes=this.mensagemApi(e,'Não foi possível cadastrar o cliente.');this.salvandoCliente=false;}});}
  editarCliente(cliente:ClientePlataforma):void{this.clienteEditando=cliente;this.erroClientes='';this.formularioEditarCliente.setValue({nome:cliente.nome,tipoPessoa:cliente.tipoPessoa,cpfCnpj:cliente.cpfCnpj??'',nomeFantasia:cliente.nomeFantasia??'',dataNascimento:cliente.dataNascimento??'',dataAbertura:cliente.dataAbertura??'',inscricaoEstadual:cliente.inscricaoEstadual??'',telefone:cliente.telefone??'',whatsapp:cliente.whatsapp??'',email:cliente.email??'',emailFinanceiro:cliente.emailFinanceiro??'',responsavelNome:cliente.responsavelNome??'',responsavelCpf:cliente.responsavelCpf??'',responsavelTelefone:cliente.responsavelTelefone??'',responsavelEmail:cliente.responsavelEmail??'',cep:cliente.cep??'',logradouro:cliente.logradouro??'',numero:cliente.numero??'',complemento:cliente.complemento??'',bairro:cliente.bairro??'',cidade:cliente.cidade??'',uf:cliente.uf??'',diaVencimento:cliente.diaVencimento,plano:cliente.plano??'',valorMensal:cliente.valorMensal,inicioContrato:cliente.inicioContrato??'',fimContrato:cliente.fimContrato??'',formaPagamento:cliente.formaPagamento??'',observacoes:cliente.observacoes??''});}
  fecharEdicaoCliente():void{this.clienteEditando=null;this.formularioEditarCliente.reset({tipoPessoa:'PF'});}
  salvarEdicaoCliente():void{if(!this.clienteEditando||this.formularioEditarCliente.invalid){this.formularioEditarCliente.markAllAsTouched();return;}this.salvandoCliente=true;this.authService.atualizarCliente(this.clienteEditando.id,{...this.formularioEditarCliente.getRawValue(),ativo:this.clienteEditando.ativo,motivoInativacao:this.clienteEditando.motivoInativacao}).subscribe({next:()=>{this.mensagemClientes='Cadastro do produtor atualizado com sucesso.';this.salvandoCliente=false;this.fecharEdicaoCliente();this.carregarClientes();},error:(e:HttpErrorResponse)=>{this.erroClientes=this.mensagemApi(e,'Não foi possível atualizar o produtor.');this.salvandoCliente=false;}});}
  alternarCliente(cliente:ClientePlataforma):void{let motivo=cliente.motivoInativacao;if(cliente.ativo){if(!window.confirm(`Deseja realmente desativar o produtor "${cliente.nome}"?\n\nOs usuários desse produtor perderão o acesso ao sistema. Somente um administrador geral poderá acessá-lo para uma futura reativação.`))return;motivo=window.prompt('Informe o motivo da desativação:','')?.trim()||null;if(!motivo){window.alert('O motivo da desativação é obrigatório.');return;}}this.erroClientes='';this.mensagemClientes='';this.authService.atualizarStatusCliente(cliente.id,!cliente.ativo,cliente.ativo?motivo:null).subscribe({next:()=>{this.mensagemClientes=`Cliente ${cliente.ativo?'desativado':'ativado'} com sucesso.`;this.carregarClientes();},error:(e:HttpErrorResponse)=>this.erroClientes=this.mensagemApi(e,'Não foi possível alterar o cliente.')});}

  ngOnDestroy(): void {
    window.removeEventListener('focus', this.atualizarAoFocar);
    if (this.atualizacaoAutomaticaId) clearInterval(this.atualizacaoAutomaticaId);
    if(this.fechamentoMenuId)clearTimeout(this.fechamentoMenuId);
  }

  @HostListener('document:mousemove',['$event']) controlarSaidaMenus(evento:MouseEvent):void{const alvo=evento.target as Element|null;if(alvo?.closest('.nav-menu')){if(this.fechamentoMenuId){clearTimeout(this.fechamentoMenuId);this.fechamentoMenuId=null;}return;}if(!this.fechamentoMenuId&&document.querySelector('.nav-menu[open]'))this.fechamentoMenuId=setTimeout(()=>{this.fecharMenus();this.fechamentoMenuId=null;},350);}

  atualizarTudo(): void {
    this.listar();
    this.listarAreas();
    this.listarPastos();
    this.gerarRelatorios();
    this.carregarGrafico();
    this.carregarFinanceiro();
    this.carregarAgenda();
    this.carregarVendas();
  }

  carregarVendas(): void {
    const consulta = ++this.consultaVendas;
    const produtorId = this.sessao?.produtor.id;
    this.carregandoVendas = true;
    this.erroCarregarVendas = '';
    this.vendaService.listar().subscribe({
      next: (vendas) => {
        if (consulta !== this.consultaVendas || produtorId !== this.sessao?.produtor.id) return;
        this.vendas = vendas;
        this.carregandoVendas = false;
      },
      error: (erro: HttpErrorResponse) => {
        if (consulta !== this.consultaVendas || produtorId !== this.sessao?.produtor.id) return;
        this.carregandoVendas = false;
        this.erroCarregarVendas = erro.status === 401
          ? 'Sua sessão expirou. Entre novamente para carregar as vendas.'
          : 'Não foi possível carregar as vendas.';
      }
    });
  }

  abrirFinanceiroVenda(venda: Venda, dialogo: HTMLDialogElement): void {
    const consulta: FinanceiroVenda = { venda, lancamentos: [], carregando: true, erro: '' };
    this.financeiroVenda = consulta;
    dialogo.showModal();
    this.financeiroService.lancamentos(venda.id).subscribe({
      next: lancamentos => {
        consulta.lancamentos = lancamentos;
        consulta.carregando = false;
      },
      error: (erro: HttpErrorResponse) => {
        consulta.erro = this.mensagemApi(erro, 'Não foi possível carregar os lançamentos vinculados à venda.');
        consulta.carregando = false;
      }
    });
  }

  buscarSaidas(): void {
    const { inicio, fim } = this.filtroSaidas;
    if (inicio && fim && inicio > fim) {
      this.erroPeriodoSaidas = 'A data inicial deve ser igual ou anterior à data final.';
      return;
    }
    this.erroPeriodoSaidas = '';
    this.periodoSaidas = { inicio, fim };
    this.carregarVendas();
  }

  buscarEntradas(): void {
    const { notaFiscal, inicio, fim } = this.filtroEntradas;
    if (inicio && fim && inicio > fim) {
      this.erroEntradas = 'A data inicial deve ser igual ou anterior à data final.';
      return;
    }

    const consulta = ++this.consultaEntradas;
    const produtorId = this.sessao?.produtor.id;
    this.erroEntradas = '';
    this.carregandoEntradas = true;
    this.service.consultarEntradas({ notaFiscal, inicio, fim })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: notas => {
          if (consulta !== this.consultaEntradas || produtorId !== this.sessao?.produtor.id) return;
          this.carregandoEntradas = false;
          this.notasEntrada = notas;
          this.filtroEntradasAplicado = { notaFiscal, inicio, fim };
        },
        error: (erro: HttpErrorResponse) => {
          if (consulta !== this.consultaEntradas || produtorId !== this.sessao?.produtor.id) return;
          this.carregandoEntradas = false;
          this.erroEntradas = this.mensagemApi(erro, 'Não foi possível carregar as notas de entrada.');
        }
      });
  }

  get totalAnimaisEntradas(): number {
    return this.notasEntrada.reduce((total, nota) => total + nota.quantidade, 0);
  }

  get totalValorEntradas(): number {
    const centavos = this.notasEntrada.reduce(
      (total, nota) => total + Math.round((nota.valorRegistrado ?? 0) * 100), 0
    );
    return centavos / 100;
  }

  imprimirConsultaEntradas(): void {
    if (!this.notasEntrada.length || this.carregandoEntradas || this.erroEntradas) return;
    const { notaFiscal, inicio, fim } = this.filtroEntradasAplicado;
    const formatarData = (data: string) => data.split('-').reverse().join('/');
    const periodo = inicio && fim ? `${formatarData(inicio)} a ${formatarData(fim)}`
      : inicio ? `A partir de ${formatarData(inicio)}` : fim ? `Até ${formatarData(fim)}` : 'Todas as datas';
    this.pdfReportService.generateTable({
      title: 'Consulta de entradas',
      producer: this.sessao?.produtor.nome ?? '—',
      period: notaFiscal.trim() ? `${periodo} · Nota fiscal: ${notaFiscal.trim()}` : periodo,
      columns: ['Aquisição', 'Nota fiscal', 'Fornecedor', 'Inscrição', 'Animais', 'Valor registrado'],
      rows: this.notasEntrada.map(nota => [
        nota.dataCompra ? formatarData(nota.dataCompra) : '—', nota.numeroNotaFiscal,
        nota.fornecedor ?? '—', nota.inscricoes ?? '—', String(nota.quantidade),
        nota.valorRegistrado === null ? 'Não informado' : formatoValorRelatorio.format(nota.valorRegistrado)
      ]),
      footer: ['Total de animais', '', '', '', String(this.totalAnimaisEntradas), formatoValorRelatorio.format(this.totalValorEntradas)],
      rightAlignedColumns: [4, 5],
      filename: 'consulta-entradas.pdf'
    });
  }

  get saidasConsultadas(): Venda[] {
    const { inicio, fim } = this.periodoSaidas;
    const notaFiscal = this.filtroSaidas.notaFiscal.trim().toLowerCase();
    return this.vendas.filter((venda) => venda.animais.length > 0 &&
      (!notaFiscal || venda.numeroNotaFiscal.toLowerCase().includes(notaFiscal)) &&
      (!inicio || venda.dataEmissao >= inicio) && (!fim || venda.dataEmissao <= fim));
  }

  get totalAnimaisSaidas(): number {
    return this.saidasConsultadas.reduce((total, venda) => total + venda.animais.length, 0);
  }

  get totalValorSaidas(): number {
    const centavos = this.saidasConsultadas.reduce(
      (total, venda) => total + Math.round((venda.valorTotal ?? 0) * 100), 0
    );
    return centavos / 100;
  }

  imprimirConsultaSaidas(): void {
    const saidas = this.saidasConsultadas;
    if (!saidas.length || this.carregandoVendas || this.erroPeriodoSaidas || this.erroCarregarVendas) return;
    const { inicio, fim } = this.periodoSaidas;
    const formatarData = (data: string) => data.split('-').reverse().join('/');
    this.pdfReportService.generateTable({
      title: 'Consulta de saídas',
      producer: this.sessao?.produtor.nome ?? '—',
      period: inicio && fim ? `${formatarData(inicio)} a ${formatarData(fim)}`
        : inicio ? `A partir de ${formatarData(inicio)}` : fim ? `Até ${formatarData(fim)}` : 'Todas as datas',
      columns: ['Emissão', 'Nota fiscal', 'Comprador', 'Inscrição', 'Animais', 'Valor'],
      rows: saidas.map((venda) => [
        formatarData(venda.dataEmissao), venda.numeroNotaFiscal, venda.compradorNome, venda.produtorNome,
        String(venda.animais.length), venda.valorTotal === null ? 'Pendente' : formatoValorRelatorio.format(venda.valorTotal)
      ]),
      footer: ['Total de animais', '', '', '', String(this.totalAnimaisSaidas), formatoValorRelatorio.format(this.totalValorSaidas)],
      rightAlignedColumns: [4, 5],
      filename: 'consulta-saidas.pdf'
    });
  }
  get animaisDisponiveisVenda(): Animal[] {
    const areaId = this.formularioVenda.controls.areaId.value;
    return this.animais
      .filter(({ id, areaId: areaAnimal, status }) =>
        !!id && areaAnimal === areaId && (status === 'ATIVO' || this.animaisSelecionadosVenda.has(id))
      )
      .sort((a, b) => (b.dataNascimento ?? '').localeCompare(a.dataNascimento ?? ''));
  }
  alternarAnimalVenda(id:number,marcado:boolean):void{marcado?this.animaisSelecionadosVenda.add(id):this.animaisSelecionadosVenda.delete(id);}
  alterarInscricaoVenda():void{this.animaisSelecionadosVenda.clear();}
  sincronizarVencimentoVenda():void{const emissao=this.formularioVenda.controls.dataEmissao.value;if(emissao)this.formularioVenda.controls.dataPrimeiroVencimento.setValue(emissao);}
  private pastosDaInscricao(areaId:number|null):Pasto[]{
    if(!areaId)return[];
    const vinculados=[...this.pastosDisponiveis,...this.catalogoPastos].filter(p=>p.ativo!==false&&(Number(p.areaId)===Number(areaId)||(p.areaIds??[]).map(Number).includes(Number(areaId))));
    return [...new Map(vinculados.map(p=>[p.id,p])).values()].sort((a,b)=>a.nome.localeCompare(b.nome));
  }
  get pastosProprietarioLote():Pasto[]{return this.pastosDaInscricao(this.formularioLote.controls.areaProprietarioId.value);}
  get pastosProprietarioAnimal():Pasto[]{return this.pastosDaInscricao(this.formulario.controls.areaId.value);}
  private dadosVenda(){return{...this.formularioVenda.getRawValue(),quantidadeNotaFiscal:this.quantidadeNotaVenda,animalIds:[...this.animaisSelecionadosVenda]};}
  get divergenciaQuantidadeVenda():boolean{return this.quantidadeNotaVenda!==null&&this.quantidadeNotaVenda!==this.animaisSelecionadosVenda.size;}
  private vendaValida():boolean{if(this.divergenciaQuantidadeVenda){this.erroVenda=`A nota informa ${this.quantidadeNotaVenda} animal(is), mas foram selecionados ${this.animaisSelecionadosVenda.size} brincos para baixa.`;return false;}if(this.formularioVenda.invalid||!this.animaisSelecionadosVenda.size){this.formularioVenda.markAllAsTouched();this.erroVenda='Preencha os campos obrigatórios destacados e selecione ao menos um brinco.';return false;}return true;}
  baixarAnimaisVenda():void{this.tentouSalvarVenda=true;this.erroVenda='';this.mensagemVenda='';if(this.editandoVendaId||!this.vendaValida())return;this.salvandoVenda=true;this.vendaService.baixarAnimais(this.dadosVenda()).subscribe({next:r=>{this.editandoVendaId=r.id;this.baixaVendaRealizada=true;this.mensagemVenda='Animais baixados. Revise os dados e clique em Concluir venda.';this.listar();this.carregarVendas();this.salvandoVenda=false;},error:(e:HttpErrorResponse)=>{this.erroVenda=this.mensagemApi(e,'Não foi possível baixar os animais.');this.salvandoVenda=false;}});}
  salvarVenda():void{this.tentouSalvarVenda=true;this.erroVenda='';this.mensagemVenda='';if(!this.baixaVendaRealizada||!this.editandoVendaId){this.erroVenda='Primeiro clique em Baixar animais para confirmar os brincos da venda.';return;}if(!this.vendaValida())return;this.salvandoVenda=true;this.vendaService.atualizar(this.editandoVendaId,this.dadosVenda()).subscribe({next:()=>{if(this.rascunhoVendaAtualId){this.rascunhosVenda=this.rascunhosVenda.filter(r=>r.id!==this.rascunhoVendaAtualId);this.salvarRascunhosVenda();}this.cancelarEdicaoVenda(false);this.mensagemVenda='Venda concluída com sucesso.';this.atualizarTudo();this.salvandoVenda=false;},error:(e:HttpErrorResponse)=>{this.erroVenda=this.mensagemApi(e,'Não foi possível concluir a venda.');this.salvandoVenda=false;}});}
    editarVenda(v:Venda):void{this.editandoVendaId=v.id;this.baixaVendaRealizada=true;this.quantidadeNotaVenda=v.animais.length;this.animaisSelecionadosVenda=new Set(v.animais.map(a=>a.id));this.formularioVenda.setValue({areaId:v.areaId,numeroNotaFiscal:v.numeroNotaFiscal,compradorNome:v.compradorNome,compradorDocumento:v.compradorDocumento,compradorTelefone:v.compradorTelefone??'',compradorEndereco:v.compradorEndereco??'',dataEmissao:v.dataEmissao,valorTotal:v.valorTotal,dataPrimeiroVencimento:v.dataPrimeiroVencimento??v.dataEmissao,quantidadeParcelas:v.quantidadeParcelas??1,contaBancariaId:v.contaBancariaId,observacoes:v.observacoes??''});document.getElementById('formulario-venda')?.scrollIntoView({behavior:'smooth'});}
    cancelarEdicaoVenda(limpar=true):void{this.editandoVendaId=null;this.baixaVendaRealizada=false;this.tentouSalvarVenda=false;this.rascunhoVendaAtualId=null;this.quantidadeNotaVenda=null;this.vendedorNotaVenda='';this.animaisSelecionadosVenda.clear();this.arquivoNotaFiscalVenda='';const hoje=this.dataLocalHoje();this.formularioVenda.reset({areaId:null,numeroNotaFiscal:'',compradorNome:'',compradorDocumento:'',compradorTelefone:'',compradorEndereco:'',dataEmissao:hoje,valorTotal:null,dataPrimeiroVencimento:hoje,quantidadeParcelas:1,contaBancariaId:null,observacoes:''});if(limpar){this.erroVenda='';this.mensagemVenda='';}}

  carregarAgenda():void{this.agendaService.listar().subscribe({next:d=>this.eventosAgenda=d,error:()=>this.erro='Não foi possível carregar a agenda.'});}
  novoEvento(dataEvento=''):void{this.eventoAgendaEditandoId=null;this.exibindoFormularioAgenda=true;this.erro='';this.mensagem='';this.formularioAgenda.reset({titulo:'',descricao:'',dataEvento,prioridade:'MEDIA',recorrencia:'NENHUMA',antecedenciaMinutos:1440});window.scrollTo({top:0,behavior:'smooth'});}
  salvarEvento():void{if(this.formularioAgenda.invalid){this.formularioAgenda.markAllAsTouched();this.erro='Preencha título, data e configurações do lembrete.';return;}const editando=this.eventoAgendaEditandoId!==null;const requisicao=editando?this.agendaService.atualizar(this.eventoAgendaEditandoId!,this.formularioAgenda.getRawValue()):this.agendaService.criar(this.formularioAgenda.getRawValue());requisicao.subscribe({next:()=>{this.cancelarEdicaoEvento(false);this.mensagem=editando?'Evento atualizado com sucesso.':'Evento salvo na agenda.';this.carregarAgenda();},error:(e:HttpErrorResponse)=>this.erro=this.mensagemApi(e,editando?'Não foi possível atualizar o evento.':'Não foi possível salvar o evento.')});}
  editarEvento(evento:EventoAgenda):void{this.eventoAgendaEditandoId=evento.id;this.exibindoFormularioAgenda=true;this.erro='';this.mensagem='';this.formularioAgenda.setValue({titulo:evento.titulo,descricao:evento.descricao??'',dataEvento:evento.dataEvento,prioridade:evento.prioridade,recorrencia:evento.recorrencia,antecedenciaMinutos:evento.antecedenciaMinutos});window.scrollTo({top:0,behavior:'smooth'});}
  cancelarEdicaoEvento(limparMensagens=true):void{this.eventoAgendaEditandoId=null;this.exibindoFormularioAgenda=false;this.formularioAgenda.reset({titulo:'',descricao:'',dataEvento:'',prioridade:'MEDIA',recorrencia:'NENHUMA',antecedenciaMinutos:1440});if(limparMensagens){this.erro='';this.mensagem='';}window.scrollTo({top:0,behavior:'smooth'});}
  alternarStatusEvento(evento:EventoAgenda):void{this.agendaService.alterarStatus(evento.id,evento.status==='PENDENTE'?'CONCLUIDO':'PENDENTE').subscribe({next:()=>this.carregarAgenda(),error:()=>this.erro='Não foi possível alterar o evento.'});}
  excluirEvento(evento:EventoAgenda):void{if(!confirm(`Excluir o evento "${evento.titulo}"?`))return;this.agendaService.excluir(evento.id).subscribe({next:()=>this.carregarAgenda(),error:()=>this.erro='Não foi possível excluir o evento.'});}
  get lembretesAtivos():EventoAgenda[]{const agora=Date.now();return this.eventosAgenda.filter(e=>e.status==='PENDENTE'&&new Date(e.dataEvento).getTime()-e.antecedenciaMinutos*60000<=agora);}

  carregarFinanceiro():void {
    this.financeiroService.contas().subscribe({next:d=>{this.contasBancarias=d;if(!this.filtroExtratoContaId&&d.length)this.filtroExtratoContaId=d[0].id;if(this.exibindoFormularioLancamento&&!this.editandoLancamentoId&&!this.formularioLancamento.controls.contaBancariaId.value)this.formularioLancamento.controls.contaBancariaId.setValue(d.find(c=>c.principal)?.id??null);}});
    this.financeiroService.lancamentos().subscribe({next:d=>{this.todosLancamentosFinanceiros=d;this.aplicarFiltroMovimentos();}});
    this.financeiroService.custos().subscribe({next:d=>this.custosLocalizacao=d});
    this.financeiroService.fluxoCaixa().subscribe({next:d=>this.titulosFinanceiros=d});
    this.financeiroService.categoriasDespesa().subscribe({next:d=>this.categoriasDespesa=d});
    this.financeiroService.fornecedoresClientes().subscribe({next:d=>this.fornecedoresClientes=d});
  }

  get fornecedoresClientesLancamento():FornecedorCliente[]{const cliente=this.formularioLancamento.controls.tipo.value==='ENTRADA';return this.fornecedoresClientes.filter(p=>p.ativo&&(cliente?p.cliente:p.fornecedor));}
  tipoLancamentoAlterado(): void {
    const tipo = this.formularioLancamento.controls.tipo;
    if (tipo.value !== 'SAIDA' && this.vinculoGadoFormulario) {
      tipo.setValue('SAIDA');
      this.erroFinanceiro = 'Remova o vínculo com o gado antes de mudar o tipo da despesa.';
      return;
    }
    this.formularioLancamento.patchValue({categoria:'',subcategoria:'',descricao:'',fornecedorClienteId:null});
  }
  erroFornecedorCliente = '';
  salvandoFornecedorCliente = false;

  abrirModalFornecedorCliente(item?: FornecedorCliente): void {
    if (this.salvandoFornecedorCliente) return;
    this.editandoFornecedorClienteId = item?.id ?? null;
    this.modalFornecedorClienteAberto = true;
    this.erroFornecedorCliente = '';
    this.erroFinanceiro = '';
    this.mensagemFinanceiro = '';
    const receita = this.formularioLancamento.controls.tipo.value === 'ENTRADA';
    this.formularioFornecedorCliente.reset({
      nome: item?.nome ?? '',
      documento: item?.documento ?? '',
      telefone: item?.telefone ?? '',
      endereco: item?.endereco ?? '',
      cliente: item?.cliente ?? receita,
      fornecedor: item?.fornecedor ?? !receita,
      ativo: item?.ativo ?? true
    });
  }

  novoFornecedorCliente(): void {
    this.abrirModalFornecedorCliente();
  }

  fecharModalFornecedorCliente(): void {
    if (this.salvandoFornecedorCliente) return;
    this.modalFornecedorClienteAberto = false;
    this.editandoFornecedorClienteId = null;
    this.erroFornecedorCliente = '';
  }

  salvarFornecedorCliente(): void {
    if (this.salvandoFornecedorCliente) return;
    const id = this.editandoFornecedorClienteId;
    const dados = this.formularioFornecedorCliente.getRawValue();
    dados.nome = dados.nome.trim();
    if (!dados.nome || this.formularioFornecedorCliente.invalid) {
      this.erroFornecedorCliente = 'Informe o nome ou a razão social com até 150 caracteres.';
      return;
    }
    if (!dados.cliente && !dados.fornecedor) {
      this.erroFornecedorCliente = 'Marque Cliente, Fornecedor ou ambos.';
      return;
    }

    this.erroFornecedorCliente = '';
    this.salvandoFornecedorCliente = true;
    const requisicao = id === null
      ? this.financeiroService.criarFornecedorCliente(dados)
      : this.financeiroService.atualizarFornecedorCliente(id, dados);
    requisicao.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: salvo => {
        this.salvandoFornecedorCliente = false;
        this.fornecedoresClientes = [
          ...this.fornecedoresClientes.filter(item => item.id !== salvo.id), salvo
        ].sort((a, b) => Number(b.ativo) - Number(a.ativo) || a.nome.localeCompare(b.nome, 'pt-BR'));
        const campo = this.formularioLancamento.controls.fornecedorClienteId;
        const disponivel = this.fornecedoresClientesLancamento.some(item => item.id === salvo.id);
        if (id === null && disponivel) campo.setValue(salvo.id);
        if (campo.value === salvo.id && !disponivel) campo.setValue(null);
        this.fecharModalFornecedorCliente();
        this.mensagemFinanceiro = id === null ? 'Cadastro salvo com sucesso.' : 'Cadastro atualizado com sucesso.';
        this.carregarFinanceiro();
      },
      error: (erro: HttpErrorResponse) => {
        this.salvandoFornecedorCliente = false;
        this.erroFornecedorCliente = erro.status === 409
          ? 'Já existe um cliente ou fornecedor com esse nome. Use outro nome ou edite o cadastro existente.'
          : this.mensagemApi(erro, 'Não foi possível salvar o fornecedor/cliente.');
      }
    });
  }

  get categoriasLancamento():CategoriaDespesa[]{const receita=this.formularioLancamento.controls.tipo.value==='ENTRADA';return this.categoriasDespesa.filter(item=>receita?item.receita:item.despesa);}
  get categoriaLancamentoSelecionada(): CategoriaDespesa | undefined {
    return this.categoriasLancamento.find(item => item.nome === this.formularioLancamento.controls.categoria.value);
  }
  get subcategoriasLancamento(){return this.categoriaLancamentoSelecionada?.subcategorias??[];}
  get subcategoriaLancamentoValida(): boolean {
    return this.subcategoriasLancamento.some(item => item.nome === this.formularioLancamento.controls.subcategoria.value);
  }
  get subcategoriasCategoriaSelecionada(){return this.categoriasDespesa.find(item=>item.id===this.categoriaDespesaSelecionadaId)?.subcategorias??[];}
  abrirModalCategoriaDespesa(modo:'CRIAR'|'EDITAR'):void{this.modoCategoriaDespesa=modo;this.modalCategoriaDespesaAberto=true;this.erroFinanceiro='';this.categoriaDespesaSelecionadaId=null;this.subcategoriaDespesaSelecionadaId=null;this.editandoCategoriaDespesaId=null;this.novaCategoriaDespesa='';this.novaSubcategoriaDespesa='';this.novaCategoriaReceita=this.formularioLancamento.controls.tipo.value==='ENTRADA';this.novaCategoriaDespesaMarcador=this.formularioLancamento.controls.tipo.value!=='ENTRADA';}
  selecionarCategoriaDespesaParaEditar():void{const categoria=this.categoriasDespesa.find(item=>item.id===this.categoriaDespesaSelecionadaId);this.editandoCategoriaDespesaId=categoria?.id??null;this.novaCategoriaDespesa=categoria?.nome??'';this.novaCategoriaReceita=categoria?.receita??false;this.novaCategoriaDespesaMarcador=categoria?.despesa??false;this.subcategoriaDespesaSelecionadaId=null;this.novaSubcategoriaDespesa='';}
  selecionarSubcategoriaDespesaParaEditar():void{this.novaSubcategoriaDespesa=this.subcategoriasCategoriaSelecionada.find(item=>item.id===this.subcategoriaDespesaSelecionadaId)?.nome??'';}
  salvarCategoriaDespesa():void{
    const nome=this.novaCategoriaDespesa.trim(),subcategoria=this.novaSubcategoriaDespesa.trim();
    if(!nome||!subcategoria||(!this.novaCategoriaReceita&&!this.novaCategoriaDespesaMarcador)){this.erroFinanceiro='Informe a categoria e a subcategoria e marque Receitas e/ou Despesas.';return;}
    if(this.modoCategoriaDespesa==='CRIAR'){
      this.financeiroService.criarCategoriaDespesa(nome,subcategoria,this.novaCategoriaReceita,this.novaCategoriaDespesaMarcador).subscribe({next:c=>{if((this.formularioLancamento.controls.tipo.value==='ENTRADA'&&c.receita)||(this.formularioLancamento.controls.tipo.value!=='ENTRADA'&&c.despesa))this.formularioLancamento.patchValue({categoria:c.nome,subcategoria:c.subcategorias[0]?.nome??''});this.fecharModalCategoriaDespesa();this.mensagemFinanceiro='Categoria e subcategoria criadas com sucesso.';this.carregarFinanceiro();},error:(e:HttpErrorResponse)=>this.erroFinanceiro=this.mensagemApi(e,'Não foi possível criar a categoria e a subcategoria.')});return;
    }
    if(!this.editandoCategoriaDespesaId){this.erroFinanceiro='Selecione a categoria que deseja editar.';return;}
    const categoriaId=this.editandoCategoriaDespesaId,subcategoriaId=this.subcategoriaDespesaSelecionadaId;
    this.financeiroService.atualizarCategoriaDespesa(categoriaId,nome,this.novaCategoriaReceita,this.novaCategoriaDespesaMarcador).subscribe({next:c=>{const requisicao=subcategoriaId?this.financeiroService.atualizarSubcategoriaDespesa(subcategoriaId,categoriaId,subcategoria):this.financeiroService.criarSubcategoriaDespesa(categoriaId,subcategoria);requisicao.subscribe({next:s=>{this.formularioLancamento.patchValue({categoria:c.nome,subcategoria:s.nome});this.fecharModalCategoriaDespesa();this.mensagemFinanceiro=subcategoriaId?'Categoria e subcategoria alteradas com sucesso.':'Categoria alterada e subcategoria criada com sucesso.';this.carregarFinanceiro();},error:(e:HttpErrorResponse)=>this.erroFinanceiro=this.mensagemApi(e,'A categoria foi alterada, mas não foi possível salvar a subcategoria.')});},error:(e:HttpErrorResponse)=>this.erroFinanceiro=this.mensagemApi(e,'Não foi possível alterar a categoria.')});
  }
  fecharModalCategoriaDespesa():void{this.modalCategoriaDespesaAberto=false;this.editandoCategoriaDespesaId=null;this.categoriaDespesaSelecionadaId=null;this.subcategoriaDespesaSelecionadaId=null;this.novaCategoriaDespesa='';this.novaSubcategoriaDespesa='';this.novaCategoriaReceita=false;this.novaCategoriaDespesaMarcador=true;}

  ordenarLancamentos(campo:typeof this.ordenacaoLancamentos):void{if(this.ordenacaoLancamentos===campo)this.direcaoLancamentos=this.direcaoLancamentos==='asc'?'desc':'asc';else{this.ordenacaoLancamentos=campo;this.direcaoLancamentos='asc';}}
  get lancamentosOrdenados():Lancamento[]{const fator=this.direcaoLancamentos==='asc'?1:-1;return [...this.lancamentosFinanceiros].sort((a,b)=>{const va=campoValor(a,this.ordenacaoLancamentos),vb=campoValor(b,this.ordenacaoLancamentos);return (va<vb?-1:va>vb?1:0)*fator;});function campoValor(l:Lancamento,campo:string):string|number{return campo==='valor'?l.valor:(l[campo as 'dataVencimento'|'dataLancamento'|'dataEfetivacao']??'9999-12-31');}}
  get movimentosFinanceirosFiltrados():Lancamento[]{return this.lancamentosOrdenados.filter(l=>this.filtroSituacaoMovimentos==='TODOS'||(this.filtroSituacaoMovimentos==='PAGOS'?!!l.dataEfetivacao:!l.dataEfetivacao));}
  filtrarMovimentos(situacao:'TODOS'|'PAGOS'|'A_PAGAR'):void{this.filtroSituacaoMovimentos=situacao;this.aplicarFiltroMovimentos();}
  aplicarFiltroMovimentos():void{const f=this.filtroMovimento,texto=f.texto.trim().toLocaleLowerCase(),fornecedor=f.fornecedor.trim().toLocaleLowerCase(),subcategoria=f.subcategoria.trim().toLocaleLowerCase();this.lancamentosFinanceiros=this.todosLancamentosFinanceiros.filter(l=>(this.filtroSituacaoMovimentos==='TODOS'||(this.filtroSituacaoMovimentos==='PAGOS'?!!l.dataEfetivacao:!l.dataEfetivacao))&&(!texto||l.descricao.toLocaleLowerCase().includes(texto))&&(!fornecedor||l.fornecedorCliente.toLocaleLowerCase().includes(fornecedor))&&(!subcategoria||(l.subcategoria??'').toLocaleLowerCase().includes(subcategoria))&&(f.tipo==='TODOS'||l.tipo===f.tipo)&&(!f.categoria||l.categoria===f.categoria)&&(!f.dataInicio||l.dataVencimento>=f.dataInicio)&&(!f.dataFim||l.dataVencimento<=f.dataFim)&&(f.valorMinimo===null||l.valor>=f.valorMinimo)&&(f.valorMaximo===null||l.valor<=f.valorMaximo));}
  get totalMovimentosFinanceiros():number{return this.lancamentosFinanceiros.reduce((total,l)=>total+(l.tipo==='ENTRADA'?l.valor:-l.valor),0);}
  get categoriasFiltroMovimentos():string[]{return [...new Set([...this.categoriasDespesa.map(c=>c.nome),...this.todosLancamentosFinanceiros.map(l=>l.categoria)])].sort((a,b)=>a.localeCompare(b));}
  limparFiltrosMovimentos():void{this.filtroMovimento={texto:'',fornecedor:'',tipo:'TODOS',categoria:'',subcategoria:'',dataInicio:'',dataFim:'',valorMinimo:null,valorMaximo:null};this.filtroSituacaoMovimentos='TODOS';this.aplicarFiltroMovimentos();}

  gerarExtrato():void {
    if(!this.filtroExtratoContaId||!this.filtroExtratoInicio||!this.filtroExtratoFim||this.filtroExtratoInicio>this.filtroExtratoFim){this.erroFinanceiro='Selecione a conta e informe um período válido para gerar o extrato.';return;}
    this.erroFinanceiro='';this.carregandoExtrato=true;this.extratoBancario=null;
    this.financeiroService.extrato(this.filtroExtratoContaId,this.filtroExtratoInicio,this.filtroExtratoFim).subscribe({next:d=>{this.extratoBancario=d;this.carregandoExtrato=false;},error:(e:HttpErrorResponse)=>{this.erroFinanceiro=this.mensagemApi(e,'Não foi possível gerar o extrato bancário.');this.carregandoExtrato=false;}});
  }

  gerarDre():void {
    if(!/^\d{4}-\d{2}$/.test(this.filtroDreMes)){this.erroFinanceiro='Informe um mês válido para gerar a DRE.';return;}
    this.filtroDreInicio=`${this.filtroDreMes}-01`;this.filtroDreFim=this.fimDoMes(this.filtroDreInicio);
    this.erroFinanceiro='';this.carregandoDre=true;this.dre=null;
    this.financeiroService.dre(this.filtroDreInicio,this.filtroDreFim,this.criterioDataDre).subscribe({next:d=>{this.dre=d;this.carregandoDre=false;},error:(e:HttpErrorResponse)=>{this.erroFinanceiro=this.mensagemApi(e,'Não foi possível gerar a DRE.');this.carregandoDre=false;}});
  }
  gerarDreAnalise():void{if(!/^\d{4}-\d{2}$/.test(this.filtroDreMes)){this.erroFinanceiro='Informe um mês válido.';return;}this.erroFinanceiro='';this.carregandoDreAnalise=true;this.financeiroService.dreAnalise(this.filtroDreMes,this.criterioDataDre).subscribe({next:d=>{this.dreAnalise=d;this.carregandoDreAnalise=false;setTimeout(()=>document.getElementById('dre-analise')?.scrollIntoView({behavior:'smooth',block:'start'}));},error:(e:HttpErrorResponse)=>{this.erroFinanceiro=this.mensagemApi(e,'Não foi possível gerar a análise vertical/horizontal.');this.carregandoDreAnalise=false;}});}
  categoriasDreAnalise(grupo:'RECEITA'|'CUSTO'|'DESPESA'):string[]{return[...new Set((this.dreAnalise?.dados??[]).filter(d=>d.grupo===grupo).map(d=>d.categoria))].sort();}
  celulaDreAnalise(grupo:'RECEITA'|'CUSTO'|'DESPESA',categoria:string,mes:string){return this.dreAnalise?.dados.find(d=>d.grupo===grupo&&d.categoria===categoria&&d.mes===mes)??null;}
  detalhesDreAnalise(grupo:'RECEITA'|'CUSTO'|'DESPESA',categoria:string):string[]{return[...new Set((this.dreAnalise?.detalhes??[]).filter(d=>d.grupo===grupo&&d.categoria===categoria).map(d=>d.detalhe))].sort((a,b)=>a.localeCompare(b));}
  valorDetalheDreAnalise(grupo:'RECEITA'|'CUSTO'|'DESPESA',categoria:string,detalhe:string,mes:string):number|null{const item=this.dreAnalise?.detalhes?.find(d=>d.grupo===grupo&&d.categoria===categoria&&d.detalhe===detalhe&&d.mes===mes);return item?item.valor:null;}
  totalGrupoMesDreAnalise(grupo:'RECEITA'|'CUSTO'|'DESPESA',mes:string):number|null{const itens=(this.dreAnalise?.dados??[]).filter(d=>d.grupo===grupo&&d.mes===mes);return itens.length?itens.reduce((total,item)=>total+item.valor,0):null;}
  totalGrupoDreAnalise(grupo:'RECEITA'|'CUSTO'|'DESPESA'):number{return (this.dreAnalise?.dados??[]).filter(d=>d.grupo===grupo).reduce((total,item)=>total+item.valor,0);}
  totalCategoriaDreAnalise(grupo:'RECEITA'|'CUSTO'|'DESPESA',categoria:string):number{return (this.dreAnalise?.dados??[]).filter(d=>d.grupo===grupo&&d.categoria===categoria).reduce((total,item)=>total+item.valor,0);}
  totalDetalheDreAnalise(grupo:'RECEITA'|'CUSTO'|'DESPESA',categoria:string,detalhe:string):number{return (this.dreAnalise?.detalhes??[]).filter(d=>d.grupo===grupo&&d.categoria===categoria&&d.detalhe===detalhe).reduce((total,item)=>total+item.valor,0);}
  resultadoPeriodoDreAnalise():number{return (this.dreAnalise?.meses??[]).reduce((total,mes)=>total+this.resultadoMesDreAnalise(mes),0);}
  resultadoFinalDreAnalise():number{const meses=this.dreAnalise?.meses??[];return meses.length?this.resultadoAcumuladoDreAnalise(meses[meses.length-1]):0;}
  resultadoMesDreAnalise(mes:string):number{return (this.dreAnalise?.dados??[]).filter(d=>d.mes===mes).reduce((total,d)=>total+(d.grupo==='RECEITA'?d.valor:-d.valor),0);}
  resultadoAcumuladoDreAnalise(mes:string):number{const meses=this.dreAnalise?.meses??[],indice=meses.indexOf(mes);return indice<0?0:meses.slice(0,indice+1).reduce((total,item)=>total+this.resultadoMesDreAnalise(item),0);}

  salvarConta():void {
    this.erroFinanceiro='';this.mensagemFinanceiro='';
    if(this.formularioConta.invalid){this.formularioConta.markAllAsTouched();this.erroFinanceiro='Não foi possível salvar a conta. Preencha: Nome da conta e Banco.';return;}
    const requisicao=this.editandoContaId?this.financeiroService.atualizarConta(this.editandoContaId,this.formularioConta.getRawValue()):this.financeiroService.criarConta(this.formularioConta.getRawValue());
    requisicao.subscribe({next:()=>{this.mensagemFinanceiro=this.editandoContaId?'Conta bancária alterada com sucesso.':'Conta bancária salva com sucesso.';this.cancelarEdicaoConta(false);this.carregarFinanceiro();},error:(e:HttpErrorResponse)=>this.erroFinanceiro=this.mensagemApi(e,'Não foi possível salvar a conta.')});
  }

  editarConta(conta:ContaBancaria):void{this.editandoContaId=conta.id;this.erroFinanceiro='';this.mensagemFinanceiro='';this.formularioConta.setValue({nome:conta.nome,banco:conta.banco,agencia:conta.agencia??'',conta:conta.conta??'',saldoInicial:conta.saldoInicial,principal:conta.principal});document.getElementById('financeiro-contas')?.scrollIntoView({behavior:'smooth',block:'start'});}
  cancelarEdicaoConta(limparMensagens=true):void{this.editandoContaId=null;this.formularioConta.reset({nome:'',banco:'',agencia:'',conta:'',saldoInicial:0,principal:false});if(limparMensagens){this.erroFinanceiro='';this.mensagemFinanceiro='';}}

  salvarLancamento():void {
    this.erroFinanceiro='';this.mensagemFinanceiro='';this.tentouSalvarLancamento=true;
    const categoriaValida = !!this.categoriaLancamentoSelecionada;
    const subcategoriaValida = this.subcategoriaLancamentoValida;
    const descricaoObrigatoria=this.formularioLancamento.controls.tipo.value!=='COMPRA_GADO'&&!this.formularioLancamento.controls.descricao.value?.trim();
    if(descricaoObrigatoria)this.formularioLancamento.controls.descricao.setErrors({required:true});
    if(this.formularioLancamento.invalid||descricaoObrigatoria||!categoriaValida||!subcategoriaValida){
      this.formularioLancamento.markAllAsTouched();const p:string[]=[];const c=this.formularioLancamento.controls;
      if(c.contaBancariaId.invalid)p.push('Conta bancária');if(c.tipo.invalid)p.push('Tipo');if(!categoriaValida)p.push('Categoria');if(!subcategoriaValida)p.push('Subcategoria');if(descricaoObrigatoria)p.push('Descrição');if(c.fornecedorClienteId.invalid)p.push('Fornecedor ou cliente');if(c.valor.invalid)p.push('Valor total maior que zero');if(c.dataLancamento.invalid)p.push('Data de emissão');if(c.dataVencimento.invalid)p.push('Data de vencimento');if(c.recorrente.value&&c.quantidadeParcelas.invalid)p.push('Quantidade de meses entre 1 e 120');
      this.erroFinanceiro=`Não foi possível ${this.editandoLancamentoId?'salvar as alterações':'salvar o lançamento'}. Preencha os campos destacados: ${p.join(', ')}.`;
      setTimeout(()=>{const campo=document.querySelector('#formulario-lancamento :is(input.ng-invalid, select.ng-invalid, select[aria-invalid="true"], textarea.ng-invalid)') as HTMLElement|null;campo?.scrollIntoView({behavior:'smooth',block:'center'});campo?.focus();});return;
    }
    if(this.formularioLancamento.controls.tipo.value==='ENTRADA'&&!this.formularioLancamento.controls.areaId.value){this.erroFinanceiro='Não foi possível salvar a receita. A área é obrigatória para venda de gado e demais receitas.';return;}
    const emissao=this.formularioLancamento.controls.dataLancamento.value,efetivacao=this.formularioLancamento.controls.dataEfetivacao.value;if(emissao&&efetivacao&&efetivacao<emissao){this.erroFinanceiro='A data de pagamento ou recebimento não pode ser menor que a data de emissão.';return;}
    const estavaEditando=!!this.editandoLancamentoId,registrandoPagamento=estavaEditando&&!!this.formularioLancamento.controls.dataEfetivacao.value;
    const vinculo = this.vinculoGadoFormulario;
    if (vinculo && vinculo.dataEmissao !== emissao) {
      this.erroFinanceiro = 'A data de emissão mudou. Selecione um movimento da nova data ou remova o vínculo.';
      return;
    }
    const pendente = this.vinculoGadoPendente;
    const dados = { ...this.formularioLancamento.getRawValue(), vinculoGado: pendente ? { tipo: pendente.tipo, id: pendente.id } : pendente };
    const requisicao = this.editandoLancamentoId
      ? this.financeiroService.atualizarLancamento(this.editandoLancamentoId, dados)
      : this.financeiroService.criarLancamento(dados);
    const meses=this.formularioLancamento.controls.recorrente.value?Number(this.formularioLancamento.controls.quantidadeParcelas.value):1;
    requisicao.subscribe({next:()=>{if(emissao)this.ultimaDataEmissaoLancamento=emissao;this.mensagemFinanceiro=registrandoPagamento?'Pagamento registrado e lançamento baixado com sucesso.':estavaEditando?'Lançamento atualizado com sucesso.':meses>1?`Despesa programada por ${meses} meses. As ocorrências futuras ficaram sem data de pagamento.`:'Lançamento financeiro salvo com sucesso.';this.tentouSalvarLancamento=false;this.cancelarEdicaoLancamento(false);this.carregarFinanceiro();setTimeout(()=>document.querySelector('.finance-feedback')?.scrollIntoView({behavior:'smooth',block:'center'}));},error:(e:HttpErrorResponse)=>{this.erroFinanceiro=this.mensagemApi(e,'Não foi possível salvar o lançamento.');setTimeout(()=>document.querySelector('.finance-feedback')?.scrollIntoView({behavior:'smooth',block:'center'}));}});
  }

  visualizarLancamento(l:Lancamento):void{this.lancamentoVisualizadoId=this.lancamentoVisualizadoId===l.id?null:l.id;}
  copiarEmissaoParaVencimento():void{const c=this.formularioLancamento.controls;if(!c.dataVencimento.value&&c.dataLancamento.value)c.dataVencimento.setValue(c.dataLancamento.value);}
  copiarVencimentoParaEfetivacao():void{const c=this.formularioLancamento.controls;if(!c.dataEfetivacao.value&&c.dataVencimento.value)c.dataEfetivacao.setValue(c.dataVencimento.value);}
  private abrirFormularioLancamento(lancamento?:Lancamento):void{
    this.editandoLancamentoId=lancamento?.id??null;
    this.vinculoGadoOriginal = lancamento ? this.lerVinculoGado(lancamento) : null;
    this.vinculoGadoPendente = undefined;
    this.exibindoFormularioLancamento=true;
    this.tentouSalvarLancamento=false;
    this.erroFinanceiro='';
    this.mensagemFinanceiro='';
    this.formularioLancamento.reset(lancamento?{
      contaBancariaId:lancamento.contaBancariaId,tipo:lancamento.tipo,categoria:lancamento.categoria?.trim()??'',subcategoria:lancamento.subcategoria?.trim()??'',descricao:lancamento.descricao,
      fornecedorClienteId:lancamento.fornecedorClienteId,valor:lancamento.valor,dataLancamento:lancamento.dataLancamento,dataVencimento:lancamento.dataVencimento,
      dataEfetivacao:lancamento.dataEfetivacao??'',recorrente:false,quantidadeParcelas:1,areaId:lancamento.areaId,pastoId:lancamento.pastoId
    }:{
      contaBancariaId:this.contasBancarias.find(c=>c.principal)?.id??null,tipo:'SAIDA',categoria:'',subcategoria:'',descricao:'',fornecedorClienteId:null,
      valor:null,dataLancamento:this.ultimaDataEmissaoLancamento,dataVencimento:'',dataEfetivacao:'',recorrente:false,quantidadeParcelas:1,areaId:null,pastoId:null
    });
    window.scrollTo({top:0,behavior:'smooth'});
    if(lancamento)setTimeout(()=>document.getElementById('data-efetivacao-lancamento')?.focus(),350);
  }
  novoLancamento():void{this.abrirFormularioLancamento();}
  editarLancamento(l:Lancamento):void{this.abrirFormularioLancamento(l);}

  get vinculoGadoFormulario(): VinculoGadoFormulario | null {
    return this.vinculoGadoPendente === undefined ? this.vinculoGadoOriginal : this.vinculoGadoPendente;
  }

  private lerVinculoGado(despesa: Lancamento): VinculoGadoFormulario | null {
    const { tipoVinculoGado, vinculoGadoId, descricaoVinculoGado, dataLancamento } = despesa;
    return tipoVinculoGado && vinculoGadoId
      ? { tipo: tipoVinculoGado, id: vinculoGadoId, descricao: descricaoVinculoGado ?? '', dataEmissao: dataLancamento }
      : null;
  }

  abrirVinculoGadoFormulario(dialogo: HTMLDialogElement): void {
    const { tipo, dataLancamento, descricao } = this.formularioLancamento.getRawValue();
    if (tipo !== 'SAIDA') return;
    if (!dataLancamento) {
      this.erroFinanceiro = 'Informe a data de emissão para localizar a compra ou venda.';
      document.getElementById('emissao-lancamento')?.focus();
      return;
    }
    this.erroFinanceiro = '';
    const atual = this.vinculoGadoFormulario;
    const selecao: SelecaoVinculoGado = {
      descricao: descricao || 'Despesa', dataEmissao: dataLancamento, atual,
      movimentos: [], selecionado: null, carregando: true, erro: ''
    };
    this.selecaoVinculoGado = selecao;
    dialogo.showModal();
    this.financeiroService.movimentosGadoPorData(dataLancamento).subscribe({
      next: ({ dataEmissao, movimentos }) => {
        selecao.dataEmissao = dataEmissao;
        selecao.movimentos = movimentos;
        selecao.selecionado = movimentos.find(m => atual && m.tipo === atual.tipo && m.id === atual.id) ?? null;
        selecao.carregando = false;
      },
      error: (erro: HttpErrorResponse) => {
        selecao.erro = this.mensagemApi(erro, 'Não foi possível carregar os movimentos de gado.');
        selecao.carregando = false;
      }
    });
  }

  confirmarVinculoGado(dialogo: HTMLDialogElement, remover = false): void {
    const selecao = this.selecaoVinculoGado;
    if (!selecao || (!remover && !selecao.selecionado)) return;
    const movimento = remover ? null : selecao.selecionado;
    this.vinculoGadoPendente = movimento && {
      tipo: movimento.tipo, id: movimento.id, dataEmissao: selecao.dataEmissao,
      descricao: [movimento.notaFiscal ? `NF ${movimento.notaFiscal}` : movimento.referencia, movimento.parceiro].filter(Boolean).join(' · ')
    };
    dialogo.close();
  }

  cancelarEdicaoLancamento(limparMensagens=true):void{this.editandoLancamentoId=null;this.exibindoFormularioLancamento=false;this.vinculoGadoOriginal=null;this.vinculoGadoPendente=undefined;this.formularioLancamento.reset({contaBancariaId:null,tipo:'SAIDA',categoria:'',subcategoria:'',descricao:'',fornecedorClienteId:null,valor:null,dataLancamento:this.ultimaDataEmissaoLancamento,dataVencimento:'',dataEfetivacao:'',recorrente:false,quantidadeParcelas:1,areaId:null,pastoId:null});if(limparMensagens){this.erroFinanceiro='';this.mensagemFinanceiro='';}window.scrollTo({top:0,behavior:'smooth'});}
  carregarTravaFinanceira():void{this.financeiroService.trava().subscribe({next:t=>{this.travaFinanceiraAtual=t.dataTrava;this.dataTravaFinanceira=t.dataTrava??'';},error:(e:HttpErrorResponse)=>this.erroFinanceiro=this.mensagemApi(e,'Não foi possível carregar a trava financeira.')});}
  salvarTravaFinanceira():void{if(!this.dataTravaFinanceira){this.erroFinanceiro='Informe a data da trava.';return;}this.salvandoTrava=true;this.erroFinanceiro='';this.financeiroService.salvarTrava(this.dataTravaFinanceira).subscribe({next:t=>{this.travaFinanceiraAtual=t.dataTrava;this.mensagemFinanceiro=`Período travado até ${this.dataTravaFinanceira}.`;this.salvandoTrava=false;},error:(e:HttpErrorResponse)=>{this.erroFinanceiro=this.mensagemApi(e,'Não foi possível salvar a trava.');this.salvandoTrava=false;}});}
  excluirLancamento(l:Lancamento):void{if(!confirm(`Deseja realmente excluir o lançamento "${l.descricao}"?`))return;this.erroFinanceiro='';this.mensagemFinanceiro='';this.financeiroService.excluirLancamento(l.id).subscribe({next:()=>{if(this.editandoLancamentoId===l.id)this.cancelarEdicaoLancamento(false);if(this.lancamentoVisualizadoId===l.id)this.lancamentoVisualizadoId=null;this.mensagemFinanceiro='Lançamento excluído com sucesso.';this.carregarFinanceiro();},error:(e:HttpErrorResponse)=>this.erroFinanceiro=this.mensagemApi(e,'Não foi possível excluir o lançamento.')});}

  get saldoTotal():number{return this.contasBancarias.reduce((t,c)=>t+c.saldo,0);}
  get saldoTotalConsolidado():number{return this.saldoTotal+this.totalPendenteReceber-this.totalPendentePagar;}
  get totalPendenteReceber():number{return this.titulosFinanceiros.filter(t=>t.tipo==='RECEBER').reduce((s,t)=>s+t.valor,0)+this.todosLancamentosFinanceiros.filter(l=>l.tipo==='ENTRADA'&&!l.dataEfetivacao).reduce((s,l)=>s+l.valor,0);}
  get totalPendentePagar():number{return this.titulosFinanceiros.filter(t=>t.tipo==='PAGAR').reduce((s,t)=>s+t.valor,0)+this.todosLancamentosFinanceiros.filter(l=>l.tipo!=='ENTRADA'&&!l.dataEfetivacao).reduce((s,l)=>s+l.valor,0);}
  get totalPastos():number{return new Set(this.areas.flatMap(area=>area.pastos.map(pasto=>pasto.id))).size;}
  percentualOcupacaoPasto(pasto:Pasto):number{return pasto.capacidade?Math.min(100,(pasto.totalAnimais/pasto.capacidade)*100):0;}
  get pastosAreaLancamento() {
    return this.areas.find(area => area.id === this.formularioLancamento.controls.areaId.value)?.pastos ?? [];
  }
  get titulosFluxoFiltrados():TituloFinanceiro[]{return this.titulosFinanceiros.filter(t=>(!this.periodoFluxoInicio||t.dataVencimento>=this.periodoFluxoInicio)&&(!this.periodoFluxoFim||t.dataVencimento<=this.periodoFluxoFim));}
  get lancamentosFluxoFiltrados():Lancamento[]{return this.todosLancamentosFinanceiros.filter(l=>!l.dataEfetivacao&&l.dataVencimento&&(!this.periodoFluxoInicio||l.dataVencimento>=this.periodoFluxoInicio)&&(!this.periodoFluxoFim||l.dataVencimento<=this.periodoFluxoFim));}
  get totalReceber():number{return this.titulosFluxoFiltrados.filter(t=>t.tipo==='RECEBER').reduce((s,t)=>s+t.valor,0)+this.lancamentosFluxoFiltrados.filter(l=>l.tipo==='ENTRADA').reduce((s,l)=>s+l.valor,0);}
  get totalPagar():number{return this.titulosFluxoFiltrados.filter(t=>t.tipo==='PAGAR').reduce((s,t)=>s+t.valor,0)+this.lancamentosFluxoFiltrados.filter(l=>l.tipo!=='ENTRADA').reduce((s,l)=>s+l.valor,0);}
  get saldoProjetado():number{return this.saldoTotal+this.totalReceber-this.totalPagar;}
  get fluxoCaixaDiario():{data:string;receber:number;pagar:number;saldo:number}[]{
    const dias=new Map<string,{data:string;receber:number;pagar:number;saldo:number}>();
    if(this.periodoFluxoInicio&&this.periodoFluxoFim){const cursor=new Date(`${this.periodoFluxoInicio}T12:00:00`);const fim=new Date(`${this.periodoFluxoFim}T12:00:00`);while(cursor<=fim){const data=`${cursor.getFullYear()}-${String(cursor.getMonth()+1).padStart(2,'0')}-${String(cursor.getDate()).padStart(2,'0')}`;dias.set(data,{data,receber:0,pagar:0,saldo:0});cursor.setDate(cursor.getDate()+1);}}
    for(const titulo of this.titulosFluxoFiltrados){const dia=dias.get(titulo.dataVencimento)??{data:titulo.dataVencimento,receber:0,pagar:0,saldo:0};if(titulo.tipo==='RECEBER')dia.receber+=titulo.valor;else dia.pagar+=titulo.valor;dia.saldo=dia.receber-dia.pagar;dias.set(titulo.dataVencimento,dia);}
    for(const lancamento of this.lancamentosFluxoFiltrados){const dia=dias.get(lancamento.dataVencimento)??{data:lancamento.dataVencimento,receber:0,pagar:0,saldo:0};if(lancamento.tipo==='ENTRADA')dia.receber+=lancamento.valor;else dia.pagar+=lancamento.valor;dias.set(lancamento.dataVencimento,dia);}
    const resultado=[...dias.values()].sort((a,b)=>a.data.localeCompare(b.data));let saldoAcumulado=this.saldoTotal;
    for(const dia of resultado){saldoAcumulado+=dia.receber-dia.pagar;dia.saldo=saldoAcumulado;}
    return resultado;
  }
  get contasDoPeriodo():{id:string;tipo:string;dataVencimento:string;nome:string;valor:number;entrada:boolean}[]{
    const titulos=this.titulosFluxoFiltrados.map(t=>({id:`t-${t.id}`,tipo:t.tipo==='RECEBER'?'Receita':'Despesa',dataVencimento:t.dataVencimento,nome:t.fornecedor,valor:t.valor,entrada:t.tipo==='RECEBER'}));
    const lancamentos=this.lancamentosFluxoFiltrados.map(l=>({id:`l-${l.id}`,tipo:l.tipo==='ENTRADA'?'Receita':l.tipo==='COMPRA_GADO'?'Compra de gado':'Despesa',dataVencimento:l.dataVencimento,nome:l.fornecedorCliente||l.descricao,valor:l.valor,entrada:l.tipo==='ENTRADA'}));
    return [...titulos,...lancamentos].sort((a,b)=>a.dataVencimento.localeCompare(b.dataVencimento));
  }
  get contasAnterioresPeriodo(){const inicio=this.periodoFluxoInicio;const titulos=this.titulosFinanceiros.filter(t=>!!inicio&&t.dataVencimento<inicio).map(t=>({id:`ta-${t.id}`,tipo:t.tipo==='RECEBER'?'Receita':'Despesa',dataVencimento:t.dataVencimento,nome:t.fornecedor,valor:t.valor,entrada:t.tipo==='RECEBER'}));const lancamentos=this.todosLancamentosFinanceiros.filter(l=>!l.dataEfetivacao&&!!inicio&&l.dataVencimento<inicio).map(l=>({id:`la-${l.id}`,tipo:l.tipo==='ENTRADA'?'Receita':l.tipo==='COMPRA_GADO'?'Compra de gado':'Despesa',dataVencimento:l.dataVencimento,nome:l.fornecedorCliente||l.descricao,valor:l.valor,entrada:l.tipo==='ENTRADA'}));return[...titulos,...lancamentos].sort((a,b)=>a.dataVencimento.localeCompare(b.dataVencimento));}
  get totalAnteriorReceber():number{return this.contasAnterioresPeriodo.filter(c=>c.entrada).reduce((s,c)=>s+c.valor,0);}
  get totalAnteriorPagar():number{return this.contasAnterioresPeriodo.filter(c=>!c.entrada).reduce((s,c)=>s+c.valor,0);}
  get totalInvestimentos():number{return this.custosLocalizacao.reduce((s,c)=>s+c.custo,0);}
  definirFimDoMes():void{if(this.filtroFluxoInicio)this.filtroFluxoFim=this.fimPeriodoPadrao(this.filtroFluxoInicio);}
  consultarPeriodoFluxo():void{if(!this.filtroFluxoInicio||!this.filtroFluxoFim){this.erroFinanceiro='Informe a data inicial e a data final do período.';return;}if(this.filtroFluxoInicio>this.filtroFluxoFim){this.erroFinanceiro='A data inicial não pode ser posterior à data final.';return;}this.erroFinanceiro='';this.periodoFluxoInicio=this.filtroFluxoInicio;this.periodoFluxoFim=this.filtroFluxoFim;}
  limparPeriodoFluxo():void{this.filtroFluxoInicio=this.dataLocalHoje();this.filtroFluxoFim=this.fimPeriodoPadrao(this.filtroFluxoInicio);this.consultarPeriodoFluxo();}

  private dataLocalHoje():string{const hoje=new Date();return `${hoje.getFullYear()}-${String(hoje.getMonth()+1).padStart(2,'0')}-${String(hoje.getDate()).padStart(2,'0')}`;}
  private dataAposDias(dias:number):string{const data=new Date();data.setDate(data.getDate()+dias);return `${data.getFullYear()}-${String(data.getMonth()+1).padStart(2,'0')}-${String(data.getDate()).padStart(2,'0')}`;}
  private fimDoMes(data:string):string{const [ano,mes]=data.split('-').map(Number);const ultimo=new Date(ano,mes,0).getDate();return `${ano}-${String(mes).padStart(2,'0')}-${String(ultimo).padStart(2,'0')}`;}
  private fimPeriodoPadrao(data:string):string{const hoje=this.dataLocalHoje();if(data.slice(0,7)!==hoje.slice(0,7))return this.fimDoMes(data);const [ano,mes,dia]=data.split('-').map(Number);const fim=new Date(ano,mes-1,dia+15);return `${fim.getFullYear()}-${String(fim.getMonth()+1).padStart(2,'0')}-${String(fim.getDate()).padStart(2,'0')}`;}

  salvarTitulo():void {
    this.erroFinanceiro='';this.mensagemFinanceiro='';
    if(this.formularioTitulo.invalid){this.formularioTitulo.markAllAsTouched();this.erroFinanceiro='Não foi possível salvar. Informe: Tipo, Fornecedor, Data de vencimento e Valor maior que zero.';return;}
    this.financeiroService.criarTitulo(this.formularioTitulo.getRawValue()).subscribe({next:()=>{this.mensagemFinanceiro='Conta do fluxo de caixa salva com sucesso.';this.formularioTitulo.reset({tipo:'PAGAR',fornecedor:'',dataVencimento:'',valor:null});this.carregarFinanceiro();},error:(e:HttpErrorResponse)=>this.erroFinanceiro=this.mensagemApi(e,'Não foi possível salvar a conta do fluxo de caixa.')});
  }

  analisarAnimaisCusto(custo: CustoLocalizacao): void {
    const chave = `${custo.areaId}-${custo.pastoId ?? 'area'}`;
    if (this.localizacaoFinanceiraAberta === chave) { this.localizacaoFinanceiraAberta = ''; this.animaisCusto = []; return; }
    this.localizacaoFinanceiraAberta = chave;
    this.service.listarPorArea(custo.areaId).subscribe({
      next: (animais) => this.animaisCusto = custo.pastoId ? animais.filter(a => a.pastoId === custo.pastoId) : animais,
      error: (e: HttpErrorResponse) => this.erro = this.mensagemApi(e, 'Não foi possível carregar os animais da localização.')
    });
  }

  carregarGrafico(): void {
    this.relatorioService.aquisicoesVendas().subscribe({ next: (dados) => this.graficoAquisicoesVendas = dados });
  }

  get maiorValorGrafico(): number {
    return Math.max(1, ...this.graficoAquisicoesVendas.flatMap((item) => [item.aquisicoes, item.vendas]));
  }

  alturaBarra(valor: number): number { return valor ? Math.max(5, (valor / this.maiorValorGrafico) * 100) : 0; }

  mesLabel(mes: string): string {
    const [ano, numeroMes] = mes.split('-');
    return `${['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'][Number(numeroMes) - 1]}/${ano.slice(2)}`;
  }

  gerarRelatorios(): void {
    if (!this.gerandoPdfPastos) this.consultarPastos(false);
  }

  gerarRelatorioPastos(): void {
    if (this.gerandoPdfPastos) return;
    const { dataInicio, dataFim } = this.filtroRelatorio;
    if (dataInicio && dataFim && dataInicio > dataFim) {
      this.erroRelatorioPastos = 'A data inicial deve ser anterior ou igual à data final.';
      return;
    }
    this.consultarPastos(true);
  }

  private consultarPastos(emitirPdf: boolean): void {
    const consulta = ++this.consultaPastos;
    const produtorId = this.sessao?.produtor.id;
    const filtro = { ...this.filtroRelatorio };
    const incluirHistorico = this.historicoVisivel || !!filtro.dataInicio || !!filtro.dataFim;
    this.gerandoPdfPastos = emitirPdf;
    this.erroRelatorioPastos = '';

    forkJoin({
      consolidado: this.relatorioService.consolidado(filtro.areaId),
      historico: this.relatorioService.historico(filtro),
      estoque: emitirPdf ? this.service.listar() : of(null)
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ consolidado, historico, estoque }) => {
        if (consulta !== this.consultaPastos || produtorId !== this.sessao?.produtor.id) return;
        this.gerandoPdfPastos = false;
        this.consolidado = consolidado;
        this.historico = historico;
        this.pastoRelatorioExpandidoId = null;
        this.animaisPastoRelatorio = [];
        if (estoque) {
          this.animaisEstoque = estoque;
          try {
            this.imprimirEstoquePastos(filtro, incluirHistorico);
          } catch {
            this.erroRelatorioPastos = 'Não foi possível gerar o PDF do estoque por pasto.';
          }
        }
      },
      error: (erro: HttpErrorResponse) => {
        if (consulta !== this.consultaPastos || produtorId !== this.sessao?.produtor.id) return;
        this.gerandoPdfPastos = false;
        this.erroRelatorioPastos = this.mensagemApi(erro, 'Não foi possível consultar o estoque por pasto.');
      }
    });
  }

  private imprimirEstoquePastos(filtro: typeof this.filtroRelatorio, incluirHistorico: boolean): void {
    const { areaId, dataInicio, dataFim } = filtro;
    const area = this.areas.find(item => item.id === areaId);
    const pastos = this.consolidadoPorPasto;
    const resumo = (pastoId: number, sexo: Sexo) => this.resumoIdadePastoTabela(pastoId, sexo, areaId)
      .map(item => `${item.faixa}: ${item.total}`).join('\n') || '—';
    const formatarData = (data: string) => data.split('-').reverse().join('/');
    const periodo = dataInicio && dataFim ? `${formatarData(dataInicio)} a ${formatarData(dataFim)}`
      : dataInicio ? `A partir de ${formatarData(dataInicio)}` : dataFim ? `Até ${formatarData(dataFim)}` : 'Todas as datas';
    const dataHora = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
    const valor = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const local = (pasto: string | null, inscricao: string | null) => [pasto, inscricao].filter(Boolean).join('\n') || '—';

    this.pdfReportService.generateTable({
      title: 'Estoque de Gado por Pasto',
      producer: this.sessao?.produtor.nome ?? '—',
      period: 'Estoque atual na data da emissão',
      metadata: [area ? `${area.nome} · Inscrição ${area.inscricao}` : areaId ? `Área ${areaId}` : 'Todas as inscrições'],
      orientation: 'portrait',
      columns: ['Pasto', 'Fêmeas por idade', 'Machos por idade', 'Total'],
      rows: pastos.length ? pastos.map(pasto => [
        pasto.pastoNome, resumo(pasto.pastoId, 'F'), resumo(pasto.pastoId, 'M'), String(pasto.total)
      ]) : [['Nenhum pasto com animais ativos', '', '', '']],
      footer: [
        'Saldo final',
        String(pastos.reduce((total, pasto) => total + pasto.femeas, 0)),
        String(pastos.reduce((total, pasto) => total + pasto.machos, 0)),
        String(this.totalConsolidado)
      ],
      columnWidths: { 0: 54, 1: 56, 2: 56, 3: 20 },
      rightAlignedColumns: [3],
      resumoFinal: this.resumoCustoEstoquePasto(areaId),
      filename: 'estoque-de-gado-por-pasto.pdf',
      additionalTable: incluirHistorico ? {
        title: 'Histórico de movimentações',
        period: periodo,
        columns: ['Data', 'Animal', 'Compra (R$)', 'Origem', 'Destino', 'Movimentação'],
        rows: this.historico.length ? this.historico.map(item => [
          dataHora.format(new Date(item.movimentadoEm)), `${item.animalNome || 'Sem nome'}\nBrinco ${item.brinco}`,
          item.valorCompra == null ? '—' : valor.format(item.valorCompra),
          local(item.pastoOrigem, item.inscricaoOrigem), local(item.pastoDestino, item.inscricaoDestino), item.observacao || '—'
        ]) : [['Nenhuma movimentação', '', '', '', '', '']],
        columnWidths: { 0: 23, 1: 31, 2: 23, 3: 31, 4: 31, 5: 47 },
        rightAlignedColumns: [2]
      } : undefined
    });
  }

  gerarControleAnimais():void{
    if(!this.filtroControleInicio||!this.filtroControleFim||this.filtroControleInicio>this.filtroControleFim){this.erroControle='Informe um período válido.';return;}
    this.erroControle='';this.carregandoControle=true;
    this.relatorioService.controleAnimais(this.filtroControleInicio,this.filtroControleFim).subscribe({next:d=>{this.controleAnimais=d;this.carregandoControle=false;},error:(e:HttpErrorResponse)=>{this.erroControle=this.mensagemApi(e,'Não foi possível gerar o controle de animais.');this.carregandoControle=false;}});
  }

  consultarMovimentacaoAnimais(): void {
    const consulta = ++this.consultaMovimentacao;
    const ano = this.filtroMovimentacaoAno;
    const areaIdConsultada = this.filtroMovimentacaoAreaId;
    this.movimentacaoAnimais = null;
    this.erroMovimentacao = '';
    if (ano === null || !Number.isInteger(ano) || ano < 1000 || ano > 9999) {
      this.erroMovimentacao = 'Informe um ano válido com quatro dígitos.';
      this.carregandoMovimentacao = false;
      return;
    }

    this.carregandoMovimentacao = true;
    this.relatorioService.movimentacaoAnimais(ano, areaIdConsultada)
      .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: dados => {
          if (consulta !== this.consultaMovimentacao) return;
          const formatarMes = new Intl.DateTimeFormat('pt-BR', {month: 'long'});
          this.mesesMovimentacao = Array.from({length: 12}, (_, mes) => ({
            nome: formatarMes.format(new Date(dados.ano, mes, 1)),
            linhas: []
          }));
          for (const linha of dados.linhas) {
            this.mesesMovimentacao[Number(linha.data.slice(5, 7)) - 1].linhas.push(linha);
          }
          this.movimentacaoAnimais = dados;
          this.carregandoMovimentacao = false;
        },
        error: (erro: HttpErrorResponse) => {
          if (consulta !== this.consultaMovimentacao) return;
          this.erroMovimentacao = this.mensagemApi(erro, 'Não foi possível consultar a movimentação de animais.');
          this.carregandoMovimentacao = false;
        }
      });
  }

  imprimirMovimentacaoAnimais(): void {
    const relatorio = this.movimentacaoAnimais;
    if (!relatorio || this.carregandoMovimentacao) return;

    const inscricao = (linha: {inscricao: string; areaNome: string}) =>
      linha.areaNome && linha.areaNome !== linha.inscricao ? `${linha.inscricao} · ${linha.areaNome}` : linha.inscricao;
    const formatarData = (data: string) => data.split('-').reverse().join('/');
    const {ano, areaConsultada, saldoInicial, totais} = relatorio;
    this.pdfReportService.generateTable({
      title: 'Entrada e Saída de Animais',
      producer: this.sessao?.produtor.nome ?? '—',
      period: `01/01/${ano} a 31/12/${ano}`,
      metadata: [areaConsultada ? `Inscrição: ${inscricao(areaConsultada)}` : 'Todas as inscrições'],
      columns: ['Data', 'Inscrição', 'Comprador / vendedor', 'Nota fiscal', 'Entrada', 'Saída', 'Saldo de animais'],
      rows: [
        [`31/12/${ano - 1}`, 'Saldo anterior', '—', '—', '—', '—', String(saldoInicial)],
        ...relatorio.linhas.map(linha => [
          formatarData(linha.data), inscricao(linha), linha.nomeParceiro || '—', linha.numeroNotaFiscal ?? linha.descricao,
          String(linha.entradas), String(linha.saidas), String(linha.saldo)
        ])
      ],
      footer: ['Totais do ano', '', '', '', String(totais.entradas), String(totais.saidas), String(totais.saldo)],
      filename: `entrada-saida-animais-${ano}.pdf`,
      orientation: 'portrait',
      columnWidths: {0: 23, 1: 36, 2: 32, 3: 30, 4: 19, 5: 17, 6: 29},
      cellPadding: 1.5,
      rightAlignedColumns: [4, 5, 6]
    });
  }

  resumoFaixasControle(faixas:Record<string,number>):string{return ['0 a 12 meses','13 a 24 meses','25 a 36 meses','37 a 48 meses','Acima de 48 meses','Idade não informada'].filter(f=>faixas[f]).map(f=>`${f}: ${faixas[f]}`).join(' · ')||'Nenhum';}

  abrirRelatorioAnimais(): void {
    this.paginaAtiva = 'relatorio-animais';
    this.filtroStatusAnimaisRelatorio='ATIVO';
    this.relatorioAnimaisVisivel = true;
    this.listar();
    this.fecharMenus();
    setTimeout(() => document.getElementById('relatorio-animais')?.scrollIntoView({ behavior: 'smooth' }));
  }

  ocultarRelatorioAnimais(): void { this.relatorioAnimaisVisivel = false; }

  get pastosEdicaoAnimalRelatorio(): Pasto[] {
    return this.pastosDaInscricao(this.formularioAnimalRelatorio.controls.areaId.value);
  }

  get pastoAtualForaDoCatalogo(): Animal | null {
    const animal = this.animalEdicaoRelatorio;
    return animal?.pastoId && animal.areaId === this.formularioAnimalRelatorio.controls.areaId.value &&
      !this.pastosEdicaoAnimalRelatorio.some((pasto) => pasto.id === animal.pastoId) ? animal : null;
  }

  editarAnimalRelatorio(animal: Animal, modal: HTMLDialogElement): void {
    this.animalEdicaoRelatorio = animal;
    this.erroEdicaoAnimalRelatorio = '';
    this.formularioAnimalRelatorio.reset({
      sexo: animal.sexo, idade: this.idadeMesesAnimal(animal), peso: animal.peso,
      areaId: animal.areaId ?? null, pastoId: animal.pastoId ?? null
    });
    modal.showModal();
  }

  fecharEdicaoAnimalRelatorio(modal: HTMLDialogElement): void {
    if (this.salvandoAnimalRelatorio) return;
    modal.close();
    this.animalEdicaoRelatorio = null;
  }

  salvarAnimalRelatorio(modal: HTMLDialogElement): void {
    const animal = this.animalEdicaoRelatorio;
    if (!animal?.id || this.salvandoAnimalRelatorio) return;

    const { sexo, idade, peso, areaId, pastoId } = this.formularioAnimalRelatorio.getRawValue();
    const controles = this.formularioAnimalRelatorio.controls;
    const edicao: EdicaoAnimalRelatorio = {};
    const erros: string[] = [];
    if (controles.sexo.invalid) erros.push('Selecione o sexo.');
    if (controles.peso.invalid) erros.push('Informe um peso entre 0,01 e 99.999.999,99 kg ou deixe o campo vazio.');
    if (sexo !== animal.sexo) edicao.sexo = sexo;
    if (peso !== animal.peso) edicao.peso = peso;

    if (controles.idade.dirty && idade !== this.idadeMesesAnimal(animal)) {
      const nascimento = idade === null ? null : this.nascimentoPelaIdade(idade);
      if (idade !== null && nascimento === null) erros.push('Informe uma idade válida em meses inteiros ou deixe o campo vazio.');
      else edicao.dataNascimento = nascimento;
    }

    if (areaId !== (animal.areaId ?? null) || pastoId !== (animal.pastoId ?? null)) {
      if (areaId && pastoId) edicao.localizacao = { areaId, pastoId };
      else erros.push('Selecione a inscrição do produtor e o pasto para alterar a localização.');
    }

    this.erroEdicaoAnimalRelatorio = erros.join(' ');
    if (erros.length) return;
    if (!Object.keys(edicao).length) {
      this.fecharEdicaoAnimalRelatorio(modal);
      return;
    }

    this.salvandoAnimalRelatorio = true;
    this.service.atualizarRelatorio(animal.id, edicao).subscribe({
      next: () => {
        this.salvandoAnimalRelatorio = false;
        this.fecharEdicaoAnimalRelatorio(modal);
        this.mensagem = 'Animal atualizado com sucesso.';
        this.listar();
        if (edicao.localizacao) {
          this.listarAreas();
          this.listarPastos();
        }
      },
      error: (erro: HttpErrorResponse) => {
        this.salvandoAnimalRelatorio = false;
        this.erroEdicaoAnimalRelatorio = this.mensagemApi(erro, 'Não foi possível atualizar o animal.');
      }
    });
  }

  abrirPagina(pagina: typeof this.paginaAtiva): void {
    this.paginaAtiva = pagina;
    this.erro = '';
    this.mensagem = '';
    this.relatorioAnimaisVisivel = pagina === 'relatorio-animais';
    if(pagina==='agenda')this.cancelarEdicaoEvento(false);
    if(pagina==='cadastro-pastos')this.cancelarEdicaoPasto();
    if(pagina==='cadastro-animais')this.cancelarEdicao();
    if(pagina==='financeiro-lancamentos'){this.cancelarEdicaoLancamento(false);this.filtroSituacaoMovimentos='A_PAGAR';this.filtroMovimento.dataFim=this.dataAposDias(7);}
    if(pagina==='relatorio-animais')this.filtroStatusAnimaisRelatorio='ATIVO';
    this.atualizarTudo();
    if (pagina === 'consulta-entradas') this.buscarEntradas();
    if(pagina==='meu-perfil')this.carregarPerfil();
    if(pagina==='produtor-usuarios')this.carregarUsuariosProdutor();
    if(pagina==='plataforma-clientes')this.carregarClientes();
    if(pagina==='financeiro-trava')this.carregarTravaFinanceira();
    if(pagina==='financeiro-resultado-inscricao'&&!this.resultadoInscricoes)this.gerarResultadoInscricoes();
    if (pagina === 'movimentacao-animais') this.consultarMovimentacaoAnimais();
    if (pagina === 'financeiro-extrato') {
      if (!this.filtroExtratoContaId && this.contasBancarias.length) this.filtroExtratoContaId = this.contasBancarias[0].id;
    }
    this.fecharMenus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private fecharMenus(): void {
    document.querySelectorAll<HTMLDetailsElement>('.nav-menu[open]').forEach((menu) => menu.removeAttribute('open'));
  }

  resumoCustoEstoquePasto(areaId: number | null): string {
    let centavos = 0;
    let semValor = 0;
    for (const animal of this.animaisEstoque) {
      if (animal.status !== 'ATIVO' || animal.pastoId == null || (areaId !== null && animal.areaId !== areaId)) continue;
      if (animal.valorCompra == null) {
        semValor++;
      } else {
        centavos += Math.round(animal.valorCompra * 100);
      }
    }
    const custo = (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const aviso = semValor ? ` (${semValor} sem valor de compra)` : '';
    return `Custo total do estoque  ${custo}${aviso}`;
  }

  get totalConsolidado(): number { return this.consolidado.reduce((total, item) => total + item.total, 0); }

  get totalEstoqueInscricoes(): number { return this.animaisEstoque.filter((animal) => animal.status === 'ATIVO').length; }

  get estoqueTodasInscricoes(): EstoquePorIdade {
    const animais = this.animaisEstoque.filter((animal) => animal.status === 'ATIVO');
    const ordem = ['0 a 12 meses', '13 a 24 meses', '25 a 36 meses', '37 a 48 meses', 'Acima de 48 meses', 'Idade não informada'];
    const faixas = ordem.map((faixa) => {
      const animaisFaixa = animais.filter((animal) => (this.faixaIdadeAnimal(animal) || 'Idade não informada') === faixa);
      const femeas = animaisFaixa.filter((animal) => animal.sexo === 'F').length;
      const machos = animaisFaixa.filter((animal) => animal.sexo === 'M').length;
      return { faixa, femeas, machos, total: femeas + machos };
    }).filter((faixa) => faixa.total > 0);
    const femeas = animais.filter((animal) => animal.sexo === 'F').length;
    const machos = animais.filter((animal) => animal.sexo === 'M').length;
    return { femeas, machos, total: femeas + machos, faixas };
  }

  get estoquePorInscricao(): EstoqueInscricao[] {
    const ordem = ['0 a 12 meses', '13 a 24 meses', '25 a 36 meses', '37 a 48 meses', 'Acima de 48 meses', 'Idade não informada'];
    return this.areas.map((area) => {
      const animais = this.animaisEstoque.filter((animal) => animal.status === 'ATIVO' && animal.areaId === area.id);
      const faixas = ordem.map((faixa) => {
        const animaisFaixa = animais.filter((animal) => (this.faixaIdadeAnimal(animal) || 'Idade não informada') === faixa);
        const femeas = animaisFaixa.filter((animal) => animal.sexo === 'F').length;
        const machos = animaisFaixa.filter((animal) => animal.sexo === 'M').length;
        return { faixa, femeas, machos, total: femeas + machos };
      });
      const femeas = animais.filter((animal) => animal.sexo === 'F').length;
      const machos = animais.filter((animal) => animal.sexo === 'M').length;
      return { areaId: area.id, areaNome: area.nome, inscricao: area.inscricao, femeas, machos, total: femeas + machos, faixas: faixas.filter((faixa) => faixa.total > 0) };
    }).filter((estoque) => estoque.total > 0);
  }

  get consolidadoPorPasto(): ConsolidadoPasto[] {
    const pastos = new Map<number, ConsolidadoPasto>();
    for (const item of this.consolidado) {
      const atual = pastos.get(item.pastoId);
      if (atual) {
        atual.total += item.total;
        atual.femeas += item.femeas;
        atual.machos += item.machos;
        atual.ativos += item.ativos;
        atual.vendidos += item.vendidos;
        atual.mortos += item.mortos;
        atual.pesoTotal += item.pesoTotal;
      } else {
        pastos.set(item.pastoId, { ...item });
      }
    }
    return [...pastos.values()].filter((pasto) => pasto.total > 0);
  }

  get estoqueDashboardPorPasto(): { pastoId: number; pastoNome: string; total: number }[] {
    const pastos = new Map<number, { pastoId: number; pastoNome: string; total: number }>();
    for (const { status, pastoId, pastoNome } of this.animaisEstoque) {
      if (status !== 'ATIVO' || pastoId == null || !pastoNome) continue;
      const pasto = pastos.get(pastoId) ?? { pastoId, pastoNome, total: 0 };
      pasto.total++;
      pastos.set(pastoId, pasto);
    }
    return [...pastos.values()].sort((a, b) => a.pastoNome.localeCompare(b.pastoNome, 'pt-BR'));
  }

  visualizarAnimaisArea(areaId: number): void {
    if (this.areaExpandidaId === areaId) {
      this.areaExpandidaId = null;
      this.animaisArea = [];
      return;
    }
    this.areaExpandidaId = areaId;
    this.animaisArea = [];
    this.carregandoAnimaisArea = true;
    this.service.listarPorArea(areaId).subscribe({
      next: (animais) => { this.animaisArea = animais; this.carregandoAnimaisArea = false; },
      error: (e: HttpErrorResponse) => { this.erro = this.mensagemApi(e, 'Não foi possível carregar os animais da área.'); this.carregandoAnimaisArea = false; }
    });
  }

  visualizarAnimaisPasto(pasto: ConsolidadoPasto): void {
    const chave=String(pasto.pastoId);
    if (this.pastoRelatorioExpandidoId === chave) {
      this.pastoRelatorioExpandidoId = null;
      this.animaisPastoRelatorio = [];
      return;
    }
    this.pastoRelatorioExpandidoId = chave;
    this.animaisPastoRelatorio = this.animaisEstoque.filter((animal) => animal.pastoId === pasto.pastoId && animal.status === 'ATIVO' && (!this.filtroRelatorio.areaId || animal.areaId === this.filtroRelatorio.areaId));
    this.carregandoAnimaisPastoRelatorio = false;
  }

  get machosPastoRelatorio(): number { return this.animaisPastoRelatorio.filter((animal) => animal.sexo === 'M').length; }
  get femeasPastoRelatorio(): number { return this.animaisPastoRelatorio.filter((animal) => animal.sexo === 'F').length; }

  resumoIdadePasto(sexo: Sexo): { faixa: string; total: number }[] {
    const ordem = ['0 a 12 meses', '13 a 24 meses', '25 a 36 meses', '37 a 48 meses', 'Acima de 48 meses', 'Idade não informada'];
    const totais = new Map<string, number>();
    for (const animal of this.animaisPastoRelatorio.filter((item) => item.sexo === sexo)) {
      const faixa = this.faixaIdadeAnimal(animal) || 'Idade não informada';
      totais.set(faixa, (totais.get(faixa) ?? 0) + 1);
    }
    return ordem.filter((faixa) => totais.has(faixa)).map((faixa) => ({ faixa, total: totais.get(faixa)! }));
  }

  resumoIdadePastoTabela(pastoId: number, sexo: Sexo, areaId = this.filtroRelatorio.areaId): { faixa: string; total: number }[] {
    const ordem = ['0 a 12 meses', '13 a 24 meses', '25 a 36 meses', '37 a 48 meses', 'Acima de 48 meses', 'Idade não informada'];
    const totais = new Map<string, number>();
    for (const animal of this.animaisEstoque.filter((item) => item.pastoId === pastoId && item.status === 'ATIVO' && item.sexo === sexo && (areaId === null || item.areaId === areaId))) {
      const faixa = this.faixaIdadeAnimal(animal) || 'Idade não informada';
      totais.set(faixa, (totais.get(faixa) ?? 0) + 1);
    }
    return ordem.filter((faixa) => totais.has(faixa)).map((faixa) => ({ faixa, total: totais.get(faixa)! }));
  }

  alternarHistorico(): void { this.historicoVisivel = !this.historicoVisivel; }

  listarAreas(): void {
    this.localizacaoService.listarAreas().subscribe({ next: (areas) => this.areas = areas, error: () => this.erro = 'Não foi possível carregar as áreas e os pastos.' });
  }

  listarPastos(): void {
    this.localizacaoService.listarCatalogoPastos().subscribe({next:pastos=>this.catalogoPastos=pastos,error:()=>this.catalogoPastos=[]});
    this.localizacaoService.listarPastos().subscribe({
      next: (pastos) => this.pastosDisponiveis = pastos,
      error: () => {
        this.pastosDisponiveis = [];
        this.erro = 'NÃ£o foi possÃ­vel carregar os pastos para seleÃ§Ã£o.';
      }
    });
  }


  salvarArea(): void {
    if (this.formularioArea.invalid) {
      this.formularioArea.markAllAsTouched();
      this.erro = 'Não foi possível salvar a área. Preencha os campos obrigatórios: Nome da área e Inscrição.';
      return;
    }
    this.erro = '';
    const area = this.formularioArea.getRawValue();
    const requisicao = this.editandoAreaId
      ? this.localizacaoService.atualizarArea(this.editandoAreaId, area)
      : this.localizacaoService.criarArea(area);
    requisicao.subscribe({
      next: () => { this.cancelarEdicaoArea(); this.listarAreas(); this.gerarRelatorios(); },
      error: (e: HttpErrorResponse) => this.erro = this.mensagemApi(e, 'Não foi possível salvar a área.')
    });
  }

  editarArea(area: Area): void {
    this.editandoAreaId = area.id;
    this.formularioArea.setValue({ nome: area.nome, inscricao: area.inscricao });
    document.getElementById('formulario-area')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  cancelarEdicaoArea(): void {
    this.editandoAreaId = null;
    this.formularioArea.reset({ nome: '', inscricao: '' });
  }

  salvarPasto(): void {
    if (this.formularioPasto.invalid) {
      this.formularioPasto.markAllAsTouched();
      this.erro = 'Não foi possível salvar o pasto. Selecione a inscrição, informe o nome e verifique os campos numéricos e o link GPS.';
      return;
    }
    this.erro = '';
    const valor = this.formularioPasto.getRawValue();
    const pasto = { areaIds: (valor.areaIds ?? []).map(Number), nome: valor.nome ?? '', capacidade: valor.capacidade, linkGps: valor.linkGps?.trim()||null, areaHa: valor.areaHa, observacoes: valor.observacoes?.trim()||null };
    const requisicao = this.editandoPastoId ? this.localizacaoService.atualizarPasto(this.editandoPastoId, pasto) : this.localizacaoService.criarPasto(pasto);
    requisicao.subscribe({
      next: () => { const editando=!!this.editandoPastoId;this.cancelarEdicaoPasto();this.mensagem=editando?'Pasto atualizado com sucesso.':'Pasto cadastrado com sucesso.';this.listarAreas();this.listarPastos();this.gerarRelatorios(); },
      error: (e: HttpErrorResponse) => this.erro = this.mensagemApi(e, 'Não foi possível salvar o pasto.')
    });
  }

  novoPasto():void {
    this.editandoPastoId=null;
    this.exibindoFormularioPasto=true;
    this.erro='';
    this.mensagem='';
    this.formularioPasto.reset({ areaIds: [], nome: '', capacidade: null, linkGps: '', areaHa: null, observacoes: '' });
    window.scrollTo({top:0,behavior:'smooth'});
  }

  editarPasto(pasto: Pasto, _areaId: number): void {
    this.paginaAtiva='cadastro-pastos';
    this.editandoPastoId = pasto.id;
    this.exibindoFormularioPasto=true;
    this.erro = '';
    const areaIds=pasto.areaIds?.length?pasto.areaIds:this.pastosDisponiveis.filter(item=>item.id===pasto.id).map(item=>item.areaId!).filter((id,index,todos)=>todos.indexOf(id)===index);
    this.formularioPasto.setValue({ areaIds, nome: pasto.nome, capacidade: pasto.capacidade, linkGps: pasto.linkGps??'', areaHa: pasto.areaHa??null, observacoes: pasto.observacoes??'' });
    window.scrollTo({top:0,behavior:'smooth'});
  }

  cancelarEdicaoPasto(): void {
    this.editandoPastoId = null;
    this.exibindoFormularioPasto=false;
    this.formularioPasto.reset({ areaIds: [], nome: '', capacidade: null, linkGps: '', areaHa: null, observacoes: '' });
    window.scrollTo({top:0,behavior:'smooth'});
  }

  abrirLinkGps(link:string|null|undefined):void{const valor=link?.trim();if(!valor)return;try{const url=new URL(valor);if(!['http:','https:'].includes(url.protocol))throw new Error();window.open(url.toString(),'_blank','noopener,noreferrer');}catch{this.erro='Informe um Link GPS válido, iniciado por http:// ou https://.';}}

  excluirPasto(pasto: Pasto): void {
    if (!confirm(`Excluir o pasto "${pasto.nome}"? Esta ação não poderá ser desfeita.`)) return;
    this.erro = '';
    this.localizacaoService.excluirPasto(pasto.id).subscribe({
      next: () => {
        if (this.editandoPastoId === pasto.id) this.cancelarEdicaoPasto();
        this.listarAreas();
        this.listarPastos();
        this.gerarRelatorios();
      },
      error: (e: HttpErrorResponse) => this.erro = this.mensagemApi(e, 'Não foi possível excluir o pasto.')
    });
  }

  alterarStatusPasto(pasto: Pasto): void {
    const ativo = !pasto.ativo;
    const acao = ativo ? 'habilitar' : 'desabilitar';
    if (!confirm(`Deseja ${acao} o pasto "${pasto.nome}"?`)) return;
    this.erro = '';
    this.localizacaoService.alterarStatusPasto(pasto.id, ativo).subscribe({
      next: () => { if (!ativo && this.editandoPastoId === pasto.id) this.cancelarEdicaoPasto(); this.listarAreas(); this.listarPastos(); },
      error: (e: HttpErrorResponse) => this.erro = this.mensagemApi(e, `Não foi possível ${acao} o pasto.`)
    });
  }

  atualizarConfirmacaoFinanceira(): void {
    const pendente = this.formularioLote.controls.financeiroPendente.value !== false;
    const obrigatorio = pendente ? [] : [Validators.required];
    this.formularioLote.controls.dataVencimentoCompra.setValidators(obrigatorio);
    this.formularioLote.controls.contaPagamentoId.setValidators(obrigatorio);
    this.formularioLote.controls.valorCompra.setValidators([Validators.required, Validators.min(0.01), Validators.max(9999999999.99)]);
    this.formularioLote.controls.dataVencimentoCompra.updateValueAndValidity({ emitEvent: false });
    this.formularioLote.controls.contaPagamentoId.updateValueAndValidity({ emitEvent: false });
    this.formularioLote.controls.valorCompra.updateValueAndValidity({ emitEvent: false });
  }

  async carregarNotaFiscal(evento: Event): Promise<void> {
    const input = evento.target as HTMLInputElement;
    const arquivos = Array.from(input.files ?? []);
    if (!arquivos.length) return;
    this.erroLote = '';
    this.mensagemLote = '';
    this.lendoNotaFiscal = true;
    let revisar = 0;
    let duplicadas = 0;
    let mesmaPessoa = 0;
    let salvas = 0;
    let ultimoItemImportado: string | null = null;
    let itemJaPendente: string | undefined;
    for (const [indice, arquivo] of arquivos.entries()) {
      this.progressoLeituraNota = `Preparando nota ${indice + 1} de ${arquivos.length}...`;
      this.arquivoNotaFiscal = arquivo.name;
      this.rascunhoLoteAtualId = null;
      this.loteEditandoIds = [];
      this.notaLoteAtualId = undefined;
      this.formularioLote.reset({ quantidade: null, prefixoBrinco: '', numeroInicial: 1, nome: '', especie: 'Bovino', raca: '', sexo: 'F', dataNascimento: '', dataCompra: '', financeiroPendente: true, dataVencimentoCompra: '', contaPagamentoId: null, valorCompra: null, fornecedor: '', numeroNotaFiscal: '', pesoMedio: null, status: 'ATIVO', valorVenda: null, contaBancariaId: null, pastoId: null, observacoes: '' });
      this.atualizarConfirmacaoFinanceira();
      try {
        const texto = arquivo.type === 'application/pdf' || arquivo.name.toLowerCase().endsWith('.pdf')
          ? await this.lerPdfNota(arquivo)
          : await this.lerImagemNota(arquivo);
        if (!texto.trim()) throw new Error('TEXTO_NAO_ENCONTRADO');
        if (this.notaComMesmaPessoa(texto)) throw new Error('NOTA_MESMA_PESSOA');
        const itensDaNota=this.aplicarDadosDaNota(texto);
        const numeroNota = String(this.formularioLote.controls.numeroNotaFiscal.value ?? '').replace(/\D/g, '');
        const fornecedor = String(this.formularioLote.controls.fornecedor.value ?? '').trim().toLocaleLowerCase();
        const notaJaCadastrada = numeroNota && this.animais.some((animal) =>
          String(animal.numeroNotaFiscal ?? '').replace(/\D/g, '') === numeroNota
          && String(animal.fornecedor ?? '').trim().toLocaleLowerCase() === fornecedor
        );
        const pendentes = numeroNota ? this.rascunhosLote.filter((rascunho) =>
          String(rascunho.dados['numeroNotaFiscal'] ?? '').replace(/\D/g, '') === numeroNota
          && String(rascunho.dados['fornecedor'] ?? '').trim().toLocaleLowerCase() === fornecedor
        ) : [];
        // Importações antigas guardavam o valor de cada linha no campo do total geral.
        // Use quantidade e valor para preservar os dados já preenchidos nas linhas reconhecidas.
        const rascunhosPorItem = itensDaNota.map((item) => pendentes.filter((rascunho) =>
          rascunho.arquivo === arquivo.name && item['quantidade'] === rascunho.dados['quantidade']
          && item['valorItem'] === (rascunho.dados['valorItem'] ?? rascunho.dados['valorCompra'])
        ));
        const correspondencias = rascunhosPorItem.flat();
        const reparoNecessario = itensDaNota.length > pendentes.length || pendentes.some((rascunho) => !rascunho.dados['valorItem']);
        const recuperando = pendentes.length > 0 && reparoNecessario && rascunhosPorItem.every((itens) => itens.length <= 1)
          && correspondencias.length === pendentes.length && new Set(correspondencias).size === pendentes.length;
        if (notaJaCadastrada || (pendentes.length && !recuperando)) {
          duplicadas++;
          itemJaPendente ??= pendentes[0]?.id;
          continue;
        }
        const dadosImportados = this.formularioLote.getRawValue();
        const dadosPreenchidos = recuperando ? pendentes[0].dados : {};
        for (const [indiceItem, item] of itensDaNota.entries()) {
          const anterior = rascunhosPorItem[indiceItem][0];
          this.rascunhoLoteAtualId = anterior?.id ?? null;
          this.formularioLote.reset({
            ...dadosImportados, ...item, ...anterior?.dados,
            valorCompra: dadosImportados.valorCompra, valorItem: item['valorItem'] as number,
            areaProprietarioId: Number(dadosPreenchidos['areaProprietarioId']) || dadosImportados.areaProprietarioId,
            contaPagamentoId: Number(dadosPreenchidos['contaPagamentoId']) || dadosImportados.contaPagamentoId,
            financeiroPendente: typeof dadosPreenchidos['financeiroPendente'] === 'boolean'
              ? dadosPreenchidos['financeiroPendente'] : dadosImportados.financeiroPendente
          });
          this.salvarRascunhoLote(true);
        }
        if (itensDaNota.length) {
          salvas++;
          ultimoItemImportado = this.itensNotaAtual[0]?.id ?? this.rascunhoLoteAtualId;
          continue;
        }
      } catch (erroNota) {
        if (erroNota instanceof Error && erroNota.message === 'NOTA_MESMA_PESSOA') { mesmaPessoa++; continue; }
        revisar++;
      }
      this.salvarRascunhoLote(true);
      salvas++;
      ultimoItemImportado = this.rascunhoLoteAtualId;
    }
    this.lendoNotaFiscal = false;
    this.progressoLeituraNota = '';
    input.value = '';
    if (ultimoItemImportado) this.editarRascunhoLote(ultimoItemImportado);
    else if (itemJaPendente) this.editarRascunhoLote(itemJaPendente);
    this.mensagemLote = salvas ? `${salvas} nota(s) salva(s) nas entradas pendentes. Revise os itens e clique em “Dar entrada na nota”.` : '';
    this.erroLote = [
      revisar ? `${revisar} nota(s) precisam de preenchimento manual.` : '',
      duplicadas ? `${duplicadas} nota(s) já foram lançadas ou estão nas entradas pendentes.` : '',
      mesmaPessoa ? `${mesmaPessoa} nota(s) não importada(s) porque remetente e destinatário são a mesma pessoa.` : ''
    ].filter(Boolean).join(' ');
  }

  private notaComMesmaPessoa(texto:string):boolean{const documentos=[...texto.matchAll(/\b(?:\d{3}\.\d{3}\.\d{3}-\d{2}|\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2})\b/g)].map(m=>m[0].replace(/\D/g,''));return documentos.length>=2&&documentos[0]===documentos[1];}
  private areaProprietariaDaNota(texto:string,...nomes:(string|undefined)[]):Area|undefined{const normalizar=(v:string)=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/gi,'').toLowerCase(),conteudo=normalizar(texto);const porInscricao=this.areas.find(a=>{const inscricao=normalizar(a.inscricao??'');return inscricao.length>=3&&conteudo.includes(inscricao);});if(porInscricao)return porInscricao;const chaves=nomes.filter((n):n is string=>!!n).map(normalizar).filter(n=>n.length>=3);return this.areas.find(a=>{const nome=normalizar(a.nome);return nome.length>=3&&(conteudo.includes(nome)||chaves.some(chave=>nome.includes(chave)||chave.includes(nome)));});}

  async carregarNotaFiscalVenda(evento:Event):Promise<void>{const input=evento.target as HTMLInputElement,arquivos=Array.from(input.files??[]);if(!arquivos.length)return;this.erroVenda='';this.mensagemVenda='';this.lendoNotaFiscalVenda=true;let salvas=0,ignoradas=0;for(const arquivo of arquivos){this.arquivoNotaFiscalVenda=arquivo.name;this.cancelarEdicaoVenda(false);this.arquivoNotaFiscalVenda=arquivo.name;try{const texto=arquivo.type==='application/pdf'||arquivo.name.toLowerCase().endsWith('.pdf')?await this.lerPdfNota(arquivo):await this.lerImagemNota(arquivo);if(!texto.trim())throw new Error('TEXTO_NAO_ENCONTRADO');if(this.notaComMesmaPessoa(texto))throw new Error('NOTA_MESMA_PESSOA');this.aplicarDadosNotaVenda(texto);const id=`venda-${Date.now()}-${Math.random().toString(36).slice(2)}`;this.rascunhosVenda.push({id,arquivo:arquivo.name,criadoEm:new Date().toISOString(),quantidade:this.quantidadeNotaVenda,vendedor:this.vendedorNotaVenda,dados:this.formularioVenda.getRawValue()});salvas++;}catch(erroNota){ignoradas++;if(erroNota instanceof Error&&erroNota.message==='NOTA_MESMA_PESSOA')this.erroVenda='Uma ou mais notas não foram importadas porque remetente e destinatário são a mesma pessoa.';}}this.salvarRascunhosVenda();this.lendoNotaFiscalVenda=false;this.progressoNotaVenda='';input.value='';this.mensagemVenda=`${salvas} nota(s) de venda salva(s) para completar.${ignoradas?` ${ignoradas} ignorada(s).`:''}`;if(salvas)this.carregarRascunhoVenda(this.rascunhosVenda.at(-1)!.id);}
  private salvarRascunhosVenda():void{localStorage.setItem('agrosys-vendas-pendentes',JSON.stringify(this.rascunhosVenda));}
  carregarRascunhoVenda(id:string):void{const r=this.rascunhosVenda.find(item=>item.id===id);if(!r)return;this.cancelarEdicaoVenda(false);this.rascunhoVendaAtualId=id;this.arquivoNotaFiscalVenda=r.arquivo;this.quantidadeNotaVenda=r.quantidade;this.vendedorNotaVenda=r.vendedor;this.formularioVenda.patchValue(r.dados);document.getElementById('formulario-venda')?.scrollIntoView({behavior:'smooth'});}
  excluirRascunhoVenda(id:string):void{this.rascunhosVenda=this.rascunhosVenda.filter(r=>r.id!==id);if(this.rascunhoVendaAtualId===id)this.cancelarEdicaoVenda(false);this.salvarRascunhosVenda();}

  private aplicarDadosNotaVenda(textoOriginal:string):void{
    const linhasLayout=textoOriginal.split(/\r?\n/).map(linha=>linha.trim()).filter(linha=>linha.includes('|'));
    const cabecalhosPessoa=linhasLayout.map((linha,indice)=>({linha,indice})).filter(item=>/nome\s*\/\s*nome empresarial/i.test(item.linha)&&/(?:CPF|CNPJ)/i.test(item.linha));
    const linhaDestinatarioLayout=cabecalhosPessoa.length>1?linhasLayout[cabecalhosPessoa[1].indice+1]:undefined;
    const valoresDestinatarioLayout=linhaDestinatarioLayout?.split('|').map(valor=>valor.trim()).filter(Boolean)??[];
    const nomeDestinatarioLayout=valoresDestinatarioLayout[0];
    const documentoDestinatarioLayout=valoresDestinatarioLayout.find(valor=>/^(?:\d{3}\.\d{3}\.\d{3}-\d{2}|\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2})$/.test(valor));
    const texto=textoOriginal.replace(/\s+/g,' ').trim(),capturar=(...rs:RegExp[])=>rs.map(r=>texto.match(r)?.[1]?.trim()).find(Boolean);
    const limparNomePessoa=(valor:string|undefined):string|undefined=>{
      if(!valor)return undefined;
      const limpo=valor
        .replace(/^.*?\b(?:nome\s*\/\s*nome empresarial|nome empresarial|raz[aã]o social|emitente|vendedor|destinat[aá]rio|comprador|cliente)\s*[:\-]?\s*/i,'')
        .replace(/^(?:(?:endere[cç]o|munic[ií]pio|fone|fax|uf|pa[ií]s)\s*[\/\-]?\s*)+/i,'')
        .replace(/^(?:VENDA|COMPRA)\s*[:\-]?\s*/i,'')
        .replace(/^(?:endere[cç]o\s+)?munic[ií]pio\s+fone\s*\/\s*fax\s+uf\s+pa[ií]s\s*/i,'')
        .replace(/^endere[cç]o\s+munic[ií]pio\s+fone\s*\/\s*fax\s+uf\s+pa[ií]s\s*/i,'')
        .replace(/\s*\b(?:CPF\s*\/?\s*CNPJ|CNPJ\s*\/?\s*CPF|CPF|CNPJ)\s*[:\-\/]?\s*$/i,'')
        .replace(/^[\s:\-\/]+|[\s:\-\/]+$/g,'').replace(/\s{2,}/g,' ').trim();
      if(limpo.length<3||/^(?:nome|nome empresarial|nome\s*\/\s*nome empresarial|CPF|CNPJ|CPF\s*\/\s*CNPJ|CNPJ\s*\/\s*CPF)$/i.test(limpo)||/(?:endere[cç]o).*munic[ií]pio.*fone\s*\/\s*fax.*\buf\b.*pa[ií]s/i.test(limpo))return undefined;
      return limpo;
    };
    const numeroNota=capturar(/NFA-e\s+(\d{2,3}(?:\.\d{3}){2})/i,/(?:N[º°o.]?|número)\s*(?:da\s*)?(?:NF-e|nota fiscal)?\s*[:#-]?\s*(\d{3,12})/i,/NF-e\s*(?:n[º°o.]?)?\s*[:#-]?\s*(\d{3,12})/i);
    const dataTexto=capturar(/(?:data (?:de )?emiss[aã]o|emitida em)\s*[:\-]?\s*(\d{2}\/\d{2}\/\d{2,4})/i);
    const nomesPorRotulo=[...texto.matchAll(/nome\s*\/\s*nome empresarial\s*[:\-]?\s*(.{3,150}?)(?=\s+(?:CNPJ|CPF|endere[cç]o|inscri[cç][aã]o|IE|nome fantasia)\b)/gi)].map(m=>limparNomePessoa(m[1])).filter((nome):nome is string=>!!nome);
    const pessoasCpf=[...texto.matchAll(/([A-ZÀ-Ý][A-ZÀ-Ý\s.'-]{3,120}?)\s+(\d{3}\.\d{3}\.\d{3}-\d{2}|\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2})/g)],pessoaDestinataria=pessoasCpf.length>1?pessoasCpf[1]:pessoasCpf[0];
    const nomeEmitenteDocumento=limparNomePessoa(pessoasCpf[0]?.[1]);
    const vendedorExtraido=nomeEmitenteDocumento??limparNomePessoa(capturar(/(?:emitente|vendedor|raz[aã]o social)\s*[:\-]?\s*(.{3,150}?)(?=\s+(?:CNPJ|CPF|endere[cç]o|inscri[cç][aã]o|IE)\b)/i,/NFA-e\s+\d{2,3}(?:\.\d{3}){2}\s+VENDA\s+(.{3,150}?)\s+\d{3}\.\d{3}\.\d{3}-\d{2}/i))??nomesPorRotulo[0];
    const nomeDestinatario=limparNomePessoa(pessoaDestinataria?.[1]?.replace(/^.*?\b(?:VENDA|COMPRA)\s+/i,''));
    const comprador=limparNomePessoa(nomeDestinatarioLayout)
      ??limparNomePessoa(capturar(/(?:destinat[aá]rio|comprador|cliente)\s*[:\-]?\s*(.{3,150}?)(?=\s+(?:CNPJ|CPF|endere[cç]o|inscri[cç][aã]o|IE)\b)/i))
      ??(nomesPorRotulo.length>1?nomesPorRotulo.at(-1):undefined)
      ??nomeDestinatario;
    const documento=documentoDestinatarioLayout??pessoaDestinataria?.[2]??capturar(/(?:destinat[aá]rio|comprador|cliente)[\s\S]{0,180}?(?:CNPJ|CPF)\s*[:\-]?\s*([\d.\/-]{11,18})/i);
    const totalRotulo=capturar(/(?:valor total (?:da (?:nota|nf-e)|dos produtos)|v\.?\s*total da nf|total da nota|valor a receber|valor total)\s*[:\-]?\s*R?\$?\s*([\d.,]+(?:,|\.)\d{2})/i,/\bTOTAL\s+R\$\s*([\d.,]+(?:,|\.)\d{2})/i);
    const valoresReais=[...texto.matchAll(/R\$\s*([\d.]+,\d{2})/gi)].map(m=>m[1]);
    const numeroMoeda=(v:string)=>Number(v.includes(',')?v.replace(/\./g,'').replace(',','.'):v),total=totalRotulo??valoresReais.sort((a,b)=>numeroMoeda(b)-numeroMoeda(a))[0];
    const quantidadesItens=[...texto.matchAll(/\b(?:CB|CAB|UN(?:ID)?\.?)\s+(\d{1,4}(?:[.,]\d{1,4})?)/gi)].map(m=>Number(m[1].replace(',','.')));
    const quantidadeItens=quantidadesItens.length?String(quantidadesItens.reduce((s,q)=>s+q,0)):undefined;
    const quantidade=quantidadeItens??capturar(/(?:quantidade|qtd\.?|qtde\.?)\s*(?:de animais|cabe[cç]as|cab)?\s*[:\-]?\s*(\d{1,4})/i,/\b(\d{1,4})\s*(?:cabe[cç]as|animais|bovinos)\b/i);
    const inicioDestinatario=texto.search(/destinat[aá]rio(?:\s*\/\s*remetente)?/i);
    const trechoDoDestinatario=inicioDestinatario>=0
      ?texto.slice(inicioDestinatario,(()=>{const fim=texto.slice(inicioDestinatario+1).search(/\b(?:dados dos produtos|produtos\s*\/\s*servi[cç]os|c[aá]lculo do imposto|transportador)\b/i);return fim>=0?inicioDestinatario+1+fim:Math.min(texto.length,inicioDestinatario+1800);})())
      :texto;
    const enderecoExtraido=[
      /endere[cç]o(?:\s+do\s+(?:destinat[aá]rio|comprador))?\s*[:\-]?\s*(.{5,255}?)(?=\s+(?:bairro\s*\/\s*distrito|bairro|munic[ií]pio|cidade|CEP|telefone|fone\s*\/\s*fax|fone|UF|pa[ií]s)\b)/i,
      /endere[cç]o\s*[:\-]\s*(.{5,255}?)(?=\s+(?:bairro|munic[ií]pio|cidade|CEP|telefone|fone|UF)\b)/i
    ].map(expressao=>trechoDoDestinatario.match(expressao)?.[1]?.replace(/\s{2,}/g,' ').trim()).find(valor=>!!valor&&!/^(?:bairro|munic[ií]pio|cidade|CEP|telefone|fone|fax|UF|pa[ií]s)(?:\s|\/|$)/i.test(valor));
    const trechoAposDocumento=documento?texto.slice(texto.indexOf(documento)+documento.length,texto.indexOf(documento)+documento.length+500):'';
    const enderecoPorSequencia=trechoAposDocumento
      .replace(/^\s*(?:\d{2}\/\d{2}\/\d{2,4})(?:\s+\d{1,2}:\d{2})?\s*/,'')
      .match(/^(.{5,255}?)\s+\d{5}-?\d{3}\b/)?.[1]?.replace(/\s{2,}/g,' ').trim();
    const endereco=enderecoExtraido??enderecoPorSequencia;
    const trechoDestinatario=documento?texto.slice(Math.max(0,texto.indexOf(documento)+documento.length),texto.indexOf(documento)+documento.length+350):'';
    const telefoneDestinatario=trechoDestinatario.match(/\b(?:\d{2}\s*)?\d{8,9}\b/)?.[0]?.replace(/\s/g,'');
    const dataIso=(v?:string)=>{if(!v)return null;const[d,m,a]=v.split('/');return`${a.length===2?'20'+a:a}-${m}-${d}`;},numero=(v?:string)=>v?Number(v.includes(',')?v.replace(/\./g,'').replace(',','.'):v):null;
    const area=this.areaProprietariaDaNota(texto,vendedorExtraido);
    this.vendedorNotaVenda=vendedorExtraido??area?.nome??this.sessao?.produtor.nome??'';this.quantidadeNotaVenda=quantidade?Math.trunc(Number(quantidade)):null;
    if(area)this.formularioVenda.controls.areaId.setValue(area.id);
    const dataEmissao=dataIso(dataTexto)??this.formularioVenda.controls.dataEmissao.value;
    this.formularioVenda.patchValue({numeroNotaFiscal:numeroNota??this.formularioVenda.controls.numeroNotaFiscal.value,compradorNome:comprador??this.formularioVenda.controls.compradorNome.value,compradorDocumento:documento??this.formularioVenda.controls.compradorDocumento.value,compradorTelefone:telefoneDestinatario??this.formularioVenda.controls.compradorTelefone.value,compradorEndereco:endereco??this.formularioVenda.controls.compradorEndereco.value,dataEmissao,valorTotal:numero(total)??this.formularioVenda.controls.valorTotal.value,dataPrimeiroVencimento:dataEmissao});
  }

  private async lerImagemNota(arquivo: File | HTMLCanvasElement): Promise<string> {
    const imagem = arquivo instanceof File ? await this.otimizarImagemNota(arquivo) : arquivo;
    const worker = await this.obterWorkerNotaFiscal();
    return (await worker.recognize(imagem)).data.text;
  }

  private obterWorkerNotaFiscal(): Promise<Worker> {
    if (!this.workerNotaFiscal) {
      this.progressoLeituraNota = 'Preparando leitor de notas (somente na primeira vez)...';
      this.workerNotaFiscal = createWorker('por', 1, { logger: (evento) => {
        if (evento.status === 'recognizing text') {
          this.progressoLeituraNota = `Reconhecendo dados: ${Math.round(evento.progress * 100)}%`;
        }
      }}).catch((erro) => { this.workerNotaFiscal = null; throw erro; });
    }
    return this.workerNotaFiscal;
  }

  private async otimizarImagemNota(arquivo: File): Promise<HTMLCanvasElement> {
    this.progressoLeituraNota = 'Otimizando imagem...';
    const bitmap = await createImageBitmap(arquivo);
    const limite = 1800;
    const escala = Math.min(1, limite / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * escala));
    canvas.height = Math.max(1, Math.round(bitmap.height * escala));
    const contexto = canvas.getContext('2d', { alpha: false });
    if (!contexto) { bitmap.close(); throw new Error('CANVAS_INDISPONIVEL'); }
    contexto.fillStyle = '#fff'; contexto.fillRect(0, 0, canvas.width, canvas.height);
    contexto.filter = 'grayscale(1) contrast(1.15)';
    contexto.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    return canvas;
  }

  private async lerPdfNota(arquivo: File): Promise<string> {
    const pdf = await pdfjsLib.getDocument({ data: await arquivo.arrayBuffer() }).promise;
    let texto = '';
    let textoLayout = '';
    const paginas = pdf.numPages;
    for (let numero = 1; numero <= paginas; numero++) {
      this.progressoLeituraNota = `Lendo página ${numero} de ${paginas}...`;
      const pagina = await pdf.getPage(numero);
      const conteudo = await pagina.getTextContent();
      texto += `\n${conteudo.items.map((item) => 'str' in item ? item.str : '').join(' ')}`;
      const itensPosicionados=conteudo.items.filter((item):item is typeof item & {str:string;transform:number[]}=>'str' in item&&!!item.str.trim()&&'transform' in item)
        .map(item=>({texto:item.str.trim(),x:item.transform[4],y:item.transform[5]})).sort((a,b)=>Math.abs(b.y-a.y)>2?b.y-a.y:a.x-b.x);
      const linhas:{y:number;itens:{texto:string;x:number;y:number}[]}[]=[];
      for(const item of itensPosicionados){let linha=linhas.find(atual=>Math.abs(atual.y-item.y)<=2);if(!linha){linha={y:item.y,itens:[]};linhas.push(linha);}linha.itens.push(item);}
      textoLayout+=`\n${linhas.sort((a,b)=>b.y-a.y).map(linha=>linha.itens.sort((a,b)=>a.x-b.x).map(item=>item.texto).join(' | ')).join('\n')}`;
    }
    if (texto.replace(/\s/g, '').length > 80) return `${texto}\n${textoLayout}`;
    const pagina = await pdf.getPage(1);
    const viewportInicial = pagina.getViewport({ scale: 1 });
    const escala = Math.min(2, 1800 / Math.max(viewportInicial.width, viewportInicial.height));
    const viewport = pagina.getViewport({ scale: escala });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width; canvas.height = viewport.height;
    const contexto = canvas.getContext('2d');
    if (!contexto) return texto;
    await pagina.render({ canvasContext: contexto, viewport }).promise;
    return `${texto}\n${textoLayout}\n${await this.lerImagemNota(canvas)}`;
  }

  private aplicarDadosDaNota(textoOriginal: string): Record<string,unknown>[] {
    const linhas = textoOriginal.split(/\r?\n/).map((linha) => linha.replace(/\s+/g, ' ').trim()).filter(Boolean);
    const texto = linhas.join(' ');
    const capturar = (...expressoes: RegExp[]) => expressoes.map((r) => texto.match(r)?.[1]?.trim()).find(Boolean);
    const numeroNota = capturar(/NFA-e\s+(\d{2,3}(?:\.\d{3}){2})/i, /N[º°o.:\s]+(\d{2,3}(?:\.\d{3}){2})/i, /(?:N[º°o.]?|número)\s*(?:da\s*)?(?:NF-e|nota fiscal)?\s*[:#-]?\s*(\d{3,12})/i, /NF-e\s*(?:n[º°o.]?)?\s*[:#-]?\s*(\d{3,12})/i);
    const fornecedor = capturar(
      /NFA-e\s+\d{2,3}(?:\.\d{3}){2}\s+(?:VENDA|COMPRA|TRANSFER[ÊE]NCIA|REMESSA)\s+(.{3,150}?)\s+\d{3}\.\d{3}\.\d{3}-\d{2}/i,
      /nome\s*\/\s*nome empresarial\s*[:\-]?\s*(.{3,150}?)(?=\s+(?:CNPJ|CPF|IE|inscri(?:ç|c)[aã]o|endereço|nome fantasia)\b)/i,
      /(?:raz[aã]o social|emitente|fornecedor)\s*[:\-]?\s*(.{3,150}?)(?=\s+(?:CNPJ|CPF|IE|inscri|endereço|data)\b)/i
    );
    const dataTexto = capturar(/(?:data (?:de )?emiss[aã]o|data da nota(?: fiscal)?(?: de entrada)?|emitida em|entrada)\s*[:\-]?\s*(\d{2}\/\d{2}\/\d{2,4})/i) ?? texto.match(/\b\d{2}\/\d{2}\/\d{4}\b/)?.[0];
    const vencimentoTexto = capturar(/(?:data(?:s)? (?:de )?vencimento|vencimento(?:s)?|vence em)\s*[:\-]?\s*(\d{2}\/\d{2}\/\d{2,4})/i);
    const linhaItem = linhas.find((linha) => /\b(gado|bezerros?|bezerras?|bois?|bovinos?|vacas?|novilh[ao]s?|garrotes?|touros?|animais?)\b/i.test(linha));
    const animal = /\b(?:GADO|BEZERROS?|BEZERRAS?|BOIS?|BOVINOS?|VACAS?|NOVILH[AO]S?|GARROTES?|TOUROS?|ANIMAIS?)\b/i;
    const moeda = /^(?:R\$\s*)?(\d[\d.]*,\d{2})$/;
    const itensLayout = linhas.flatMap((linha) => {
      const colunas = linha.split(' | ');
      const unidade = colunas.findIndex((valor) => /^(?:CB|CAB|UN(?:ID)?\.?)$/i.test(valor));
      if (unidade < 1) return [];
      const descricao = colunas.slice(0, unidade).find((valor) => animal.test(valor));
      const quantidade = colunas[unidade + 1];
      const valor = colunas[unidade + 3]?.match(moeda)?.[1];
      return descricao && /^\d+(?:[.,]\d+)?$/.test(quantidade ?? '') && valor
        ? [{ descricao, quantidade, valor }] : [];
    });
    const itensNfa = itensLayout.length ? itensLayout : [...texto.matchAll(/\b((?:GADO|BEZERROS?|BEZERRAS?|BOIS?|BOVINOS?|VACAS?|NOVILH[AO]S?|GARROTES?|TOUROS?|ANIMAIS?)[\p{L}\d /-]{2,100}?)\s+\d{1,3}\s+(?:CB|CAB|UN(?:ID)?\.?)\s+(\d{1,4}(?:[.,]\d{1,4})?)\s+(?:R\$\s*)?(\d[\d.]*,\d{2})(?!\d)/giu)]
      .map(([, descricao, quantidade, valor]) => ({ descricao, quantidade, valor }));
    const itemNfa = itensNfa[0];
    const descricaoItem = itemNfa?.descricao.trim() ?? linhaItem?.match(animal)?.[0];
    const inicioItem = linhaItem && descricaoItem ? linhaItem.toLocaleLowerCase().indexOf(descricaoItem.toLocaleLowerCase()) : -1;
    // Em PDFs o extrator pode devolver a página toda em uma única linha. Limitar o trecho evita capturar impostos/totais posteriores.
    const trechoItem = linhaItem && inicioItem >= 0 ? linhaItem.slice(inicioItem, inicioItem + 300) : linhaItem;
    const valoresItem = trechoItem?.match(/(?:R\$\s*)?\d{1,3}(?:\.\d{3})*,\d{2,4}|(?:R\$\s*)?\d+,\d{2,4}/g) ?? [];
    const totalItens = itensNfa.length ? itensNfa.reduce((total, item) => total + Number(item.valor.replace(/\./g, '').replace(',', '.')), 0) : null;
    const quantidadeItens = itensNfa.length ? itensNfa.reduce((total, item) => total + Number(item.quantidade.replace(',', '.')), 0) : null;
    const indiceTotal = linhas.findIndex((linha) => linha.split(' | ').some((valor) => /^VALOR TOTAL DA (?:NOTA|NF-E)$/i.test(valor)));
    const totalLayout = indiceTotal >= 0 ? linhas[indiceTotal + 1]?.split(' | ').at(-1)?.match(moeda)?.[1] : undefined;
    const totalTexto = totalLayout ?? capturar(/(?:valor total da nota|total da nota|valor a pagar)\s*:?\s*(?:R\$\s*)?([\d.]+,\d{2})/i)
      ?? (totalItens !== null ? totalItens.toFixed(2).replace('.', ',') : valoresItem.at(-1)?.replace(/R\$\s*/i, ''));
    const quantidadeTexto = quantidadeItens !== null ? String(quantidadeItens) : trechoItem?.match(/\b(\d{1,4}(?:[.,]0+)?)\s*(?:CAB|CB|UN(?:ID)?\.?|CABE(?:Ç|C)AS?)\b/i)?.[1]
      ?? trechoItem?.match(/\b(?:QTD\.?|QTDE\.?|QUANTIDADE)\s*[:\-]?\s*(\d{1,4}(?:[.,]0+)?)/i)?.[1]
      ?? capturar(/(?:quantidade|qtd\.?|qtde\.?)\s*(?:de animais|cabeças|cab)?\s*[:\-]?\s*(\d{1,4})/i, /(\d{1,4})\s*(?:cabeças|animais|bovinos)\b/i);
    const pesoTexto = capturar(/(?:peso (?:médio|unitário))\s*[:\-]?\s*([\d.]+,?\d*)\s*kg/i);
    const numero = (valor?: string) => valor ? Number(valor.replace(/\./g, '').replace(',', '.')) : null;
    const dataIso = (valor?: string): string | null => {
      if (!valor) return null;
      const [dia, mes, anoCurto] = valor.split('/');
      return `${anoCurto.length === 2 ? `20${anoCurto}` : anoCurto}-${mes}-${dia}`;
    };
    const nascimentoMedio = (dataReferencia: string, descricao?: string): string | null => {
      if (!descricao) return null;
      const faixa = descricao.match(/\b(\d{1,2})\s*(?:\/|-|A)\s*(\d{1,2})\s*M(?:ESES?)?\b/i)
        ?? descricao.match(/\bDE\s+(\d{1,2})\s+A\s+(\d{1,2})\s+MESES?\b/i);
      let mesesMedios: number;
      if (faixa) {
        const minimo = Number(faixa[1]);
        const maximo = Number(faixa[2]);
        if (minimo < 0 || maximo < minimo || maximo > 120) return null;
        mesesMedios = (minimo + maximo) / 2;
      } else {
        // Estimativas zootécnicas usadas somente quando a nota não informa uma faixa de idade.
        const idadeTipica = /\bBEZERR[AO]S?\b/i.test(descricao) ? 8
          : /\bGARROTES?\b/i.test(descricao) ? 18
          : /\bRECRIA\b/i.test(descricao) ? 9
          : /\bNOVILH[AO]S?\b/i.test(descricao) ? 24
          : /\bBOIS?\b/i.test(descricao) ? 30
          : /\bTOUROS?\b/i.test(descricao) ? 36
          : /\bVACAS?\b/i.test(descricao) ? 48
          : null;
        if (idadeTipica === null) return null;
        mesesMedios = idadeTipica;
      }
      const [ano, mes, dia] = dataReferencia.split('-').map(Number);
      const nascimento = new Date(Date.UTC(ano, mes - 1, dia));
      nascimento.setUTCMonth(nascimento.getUTCMonth() - Math.floor(mesesMedios));
      if (!Number.isInteger(mesesMedios)) nascimento.setUTCDate(nascimento.getUTCDate() - 15);
      return nascimento.toISOString().slice(0, 10);
    };
    const atualizacao: Record<string, unknown> = {};
    if (numeroNota) atualizacao['numeroNotaFiscal'] = numeroNota;
    if (fornecedor) {const nomeFornecedor=fornecedor.replace(/\s{2,}/g,' ').trim();atualizacao['fornecedor']=nomeFornecedor;const area=this.areaProprietariaDaNota(texto,nomeFornecedor);if(area)atualizacao['areaProprietarioId']=area.id;}
    else {const area=this.areaProprietariaDaNota(texto);if(area)atualizacao['areaProprietarioId']=area.id;}
    if (totalTexto) atualizacao['valorCompra'] = numero(totalTexto);
    if (quantidadeTexto && Number(quantidadeTexto.replace(',', '.'))) atualizacao['quantidade'] = Math.trunc(Number(quantidadeTexto.replace(',', '.')));
    if (itemNfa) atualizacao['valorItem'] = numero(itemNfa.valor);
    if (pesoTexto) atualizacao['pesoMedio'] = numero(pesoTexto);
    const dataCompra = dataIso(dataTexto);
    if (dataCompra) {
      atualizacao['dataCompra'] = dataCompra;
      atualizacao['dataVencimentoCompra'] = dataIso(vencimentoTexto) ?? dataCompra;
      if (descricaoItem) atualizacao['prefixoBrinco'] = `${dataCompra.slice(8, 10)}${dataCompra.slice(5, 7)}${descricaoItem.charAt(0).toUpperCase()}`;
      const dataNascimento = nascimentoMedio(dataCompra, descricaoItem);
      if (dataNascimento) atualizacao['dataNascimento'] = dataNascimento;
      if (descricaoItem && /\b(BEZERRA|NOVILHA|VACA)S?\b/i.test(descricaoItem)) atualizacao['sexo'] = 'F';
      else if (descricaoItem && /\b(BEZERRO|GARROTE|BOI|TOURO)S?\b/i.test(descricaoItem)) atualizacao['sexo'] = 'M';
    }
    // Uma nota com valor e vencimento identificados deve gerar a obrigação financeira.
    // A conta permanece obrigatória antes da confirmação da entrada do lote.
    if (atualizacao['valorCompra'] && atualizacao['dataVencimentoCompra']) atualizacao['financeiroPendente'] = false;
    this.formularioLote.patchValue(atualizacao);
    this.atualizarConfirmacaoFinanceira();
    if(itensNfa.length<=1)return [];
    return itensNfa.map((item,indice)=>{
      const descricao = item.descricao.trim();
      const quantidade = Math.trunc(Number(item.quantidade.replace(',', '.')));
      const dados:Record<string,unknown>={...atualizacao,quantidade,valorItem:numero(item.valor),
        prefixoBrinco:`${String(atualizacao['prefixoBrinco']??'ITEM')}-I${indice+1}`};
      if(dataCompra){const nascimento=nascimentoMedio(dataCompra,descricao);dados['dataNascimento']=nascimento??'';}
      if(/\b(BEZERRA|NOVILHA|VACA)S?\b/i.test(descricao))dados['sexo']='F';
      else if(/\b(BEZERRO|GARROTE|BOI|TOURO)S?\b/i.test(descricao))dados['sexo']='M';
      return dados;
    });
  }

  imprimirEstoqueInscricoes(): void {
    const consolidado = this.estoqueTodasInscricoes;
    if (!consolidado.total) return;
    const hoje = this.dataLocalHoje();
    this.pdfReportService.gerarEstoqueInscricoes({
      produtor: this.sessao?.produtor.nome ?? '—',
      data: hoje.split('-').reverse().join('/'),
      inscricoes: this.estoquePorInscricao,
      consolidado,
      filename: `estoque-por-inscricao-${hoje}.pdf`
    });
  }

  imprimirRelatorioVendasDre():void{
    const demonstrativo=this.demonstrativoVendas;
    if(!demonstrativo)return;
    const moeda=new Intl.NumberFormat('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
    const data=(valor:string|null):string=>valor?new Intl.DateTimeFormat('pt-BR').format(new Date(`${valor}T12:00:00`)):'—';
    const resultado=(valor:number):string=>`${valor>=0?'+':''}${moeda.format(valor)}`;
    this.pdfReportService.generateTable({
      title:'Demonstrativo de Vendas',
      subtitle:'Resultado individual dos animais vendidos',
      producer:this.sessao?.produtor.nome??'—',
      period:`${data(demonstrativo.dataInicio)} a ${data(demonstrativo.dataFim)}`,
      metadata:[`${demonstrativo.animais.length} animal(is) vendido(s)`],
      metrics:[
        {label:'Custo total',value:moeda.format(demonstrativo.totalCompras)},
        {label:'Venda total',value:moeda.format(demonstrativo.totalVendas)},
        {label:'Resultado',value:moeda.format(demonstrativo.totalResultado)}
      ],
      columns:['Brinco','Sexo','Compra','Venda','Idade','Custo','Valor da venda','Resultado'],
      rows:demonstrativo.animais.map(animal=>[
        animal.brinco,animal.sexo==='M'?'Macho':'Fêmea',data(animal.dataCompra),data(animal.dataVenda),
        animal.idadeMeses!==null?`${animal.idadeMeses} meses`:'—',moeda.format(animal.valorCompra),
        moeda.format(animal.valorVenda),resultado(animal.resultado)
      ]),
      footer:['Totais','','','',`${demonstrativo.animais.length} registro(s)`,moeda.format(demonstrativo.totalCompras),moeda.format(demonstrativo.totalVendas),moeda.format(demonstrativo.totalResultado)],
      filename:`demonstrativo-vendas-${demonstrativo.dataInicio}-${demonstrativo.dataFim}.pdf`,
      columnWidths:{0:30,1:20,2:29,3:29,4:25,5:45,6:45,7:50},
      rightAlignedColumns:[4,5,6,7],
      signedColumns:[7]
    });
  }
  imprimirCadastroAnimais():void{
    const grupos = this.gruposCadastroAnimais;
    const pasto = this.catalogoPastos.find(item => item.id === this.filtroPastoCadastroAplicado);
    const moeda=new Intl.NumberFormat('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
    const data=(valor:string|null|undefined):string=>valor?new Intl.DateTimeFormat('pt-BR').format(new Date(`${valor}T12:00:00`)):'—';
    const valorTotal=grupos.reduce((total,grupo)=>total+Number(this.valorTotalGrupo(grupo.animais)??0),0);
    const quantidadeTotal=grupos.reduce((total,grupo)=>total+grupo.animais.length,0);
    const hoje=this.dataLocalHoje();
    this.pdfReportService.generateTable({
      title:'Relatório de Cadastro de Animais',
      subtitle:'Animais cadastrados individualmente e por lote',
      producer:this.sessao?.produtor.nome??'—',
      period:this.filtroAquisicaoInicioAplicado||this.filtroAquisicaoFimAplicado
        ?`${this.filtroAquisicaoInicioAplicado?data(this.filtroAquisicaoInicioAplicado):'Início'} a ${this.filtroAquisicaoFimAplicado?data(this.filtroAquisicaoFimAplicado):'Hoje'}`
        :`Posição em ${data(hoje)}`,
      metadata: [
        ...(this.busca ? [`Busca: ${this.busca}`] : []),
        ...(pasto ? [`Pasto: ${pasto.nome}`] : []),
        `${grupos.length} registro(s)`
      ],
      metrics:[
        {label:'Quantidade de animais',value:String(quantidadeTotal)},
        {label:'Valor total',value:moeda.format(valorTotal)}
      ],
      columns:['Animal','Área / pasto','Espécie / raça','Data de aquisição','Nota fiscal','Quantidade','Valor','Status'],
      rows:grupos.map(grupo=>{
        const animal=grupo.animais[0];
        const valor=this.valorTotalGrupo(grupo.animais);
        return [
          grupo.ehLote?`Lote ${grupo.prefixo}`:`${animal.nome||'Sem nome'}\nBrinco ${animal.brinco}`,
          `${animal.areaNome||'Área não informada'}\n${animal.pastoNome||'Pasto não informado'}`,
          `${animal.especie}\n${animal.raca||'Raça não informada'}`,
          data(animal.dataCompra),
          animal.numeroNotaFiscal||'—',
          String(grupo.animais.length),
          valor!==null?moeda.format(valor):'—',
          grupo.ehLote?'Lote':this.statusLabel(animal.status)
        ];
      }),
      footer:['Totais','','','','',String(quantidadeTotal),moeda.format(valorTotal),''],
      filename:`cadastro-animais-${hoje}.pdf`,
      columnWidths:{0:42,1:44,2:38,3:31,4:29,5:20,6:36,7:24},
      rightAlignedColumns:[5,6],
      cellPadding:1.5
    });
  }
  imprimirMovimentacoesFinanceiras():void{
    const movimentos=this.lancamentosFinanceiros;
    const moeda=new Intl.NumberFormat('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
    const data=(valor:string|null):string=>valor?new Intl.DateTimeFormat('pt-BR').format(new Date(`${valor}T12:00:00`)):'Em aberto';
    const entradas=movimentos.filter(l=>l.tipo==='ENTRADA').reduce((total,l)=>total+l.valor,0);
    const saidas=movimentos.filter(l=>l.tipo!=='ENTRADA').reduce((total,l)=>total+l.valor,0);
    const situacao=this.filtroSituacaoMovimentos==='A_PAGAR'?'A pagar':this.filtroSituacaoMovimentos==='PAGOS'?'Pagos':'Todos';
    const periodo=this.filtroMovimento.dataInicio
      ?`${data(this.filtroMovimento.dataInicio)} a ${data(this.filtroMovimento.dataFim)}`
      :this.filtroMovimento.dataFim?`Até ${data(this.filtroMovimento.dataFim)}`:'Todos os vencimentos';
    this.pdfReportService.generateTable({
      title:'Relatório de Movimentações Financeiras',
      subtitle:'Listagem financeira filtrada',
      producer:this.sessao?.produtor.nome??'—',
      period:periodo,
      metadata:[`Situação: ${situacao}`,`${movimentos.length} registro(s)`],
      metrics:[
        {label:'Entradas',value:moeda.format(entradas)},
        {label:'Saídas',value:moeda.format(saidas)},
        {label:'Saldo',value:moeda.format(entradas-saidas)}
      ],
      columns:['Fornecedor / cliente','Descrição','Categoria','Vencimento','Pagamento','Valor'],
      rows:movimentos.map(l=>[
        l.fornecedorCliente||'—',l.descricao,
        l.categoria,data(l.dataVencimento),
        l.dataEfetivacao?data(l.dataEfetivacao):'',
        `${l.tipo==='ENTRADA'?'+':'-'} ${moeda.format(l.valor)}`
      ]),
      footer:['Total líquido da listagem','','',`${movimentos.length} registro(s)`,'',moeda.format(entradas-saidas)],
      filename:`movimentacoes-financeiras-${this.dataLocalHoje()}.pdf`,
      columnWidths:{0:61,1:54,2:43,3:30,4:27,5:42},
      rightAlignedColumns:[5],
      signedColumns:[5],
      cellPadding:1.2
    });
  }
  gerarDemonstrativoVendas():void{this.erroDemonstrativo='';this.carregandoDemonstrativo=true;this.financeiroService.demonstrativoVendas(this.filtroDemonstrativoInicio,this.filtroDemonstrativoFim,this.filtroDemonstrativoAreaId).subscribe({next:d=>{this.demonstrativoVendas=d;this.carregandoDemonstrativo=false;},error:(e:HttpErrorResponse)=>{this.erroDemonstrativo=this.mensagemApi(e,'Não foi possível gerar o demonstrativo de vendas.');this.carregandoDemonstrativo=false;}});}
  gerarResultadoInscricoes():void{this.erroResultadoInscricoes='';if(!this.filtroResultadoInicio||!this.filtroResultadoFim||this.filtroResultadoInicio>this.filtroResultadoFim){this.erroResultadoInscricoes='Informe um período válido para a consulta.';return;}if(this.precoKgResultado!==null&&this.precoKgResultado<=0){this.erroResultadoInscricoes='O preço estimado por kg deve ser maior que zero.';return;}this.carregandoResultadoInscricoes=true;this.financeiroService.resultadoInscricoes(this.filtroResultadoInicio,this.filtroResultadoFim,this.precoKgResultado).subscribe({next:d=>{this.resultadoInscricoes=d;this.carregandoResultadoInscricoes=false;},error:(e:HttpErrorResponse)=>{this.erroResultadoInscricoes=this.mensagemApi(e,'Não foi possível consultar o resultado por inscrição.');this.carregandoResultadoInscricoes=false;}});}
  totalResultadoInscricoes(campo:'resultadoRealizado'|'resultadoProjetado'|'resultadoEconomico'):number{return (this.resultadoInscricoes?.inscricoes??[]).reduce((total,item)=>total+Number(item[campo]??0),0);}
  totalCompraAnimaisDre():number{return (this.dre?.animaisVendidos??[]).reduce((t,a)=>t+a.valorCompra,0);}
  totalVendaAnimaisDre():number{return (this.dre?.animaisVendidos??[]).reduce((t,a)=>t+a.valorVenda,0);}
  totalResultadoAnimaisDre():number{return (this.dre?.animaisVendidos??[]).reduce((t,a)=>t+a.resultado,0);}

  private carregarRascunhosLote(): void {
    try { this.rascunhosLote = JSON.parse(localStorage.getItem('agrosys-entradas-lote-pendentes') || '[]'); }
    catch { this.rascunhosLote = []; }
  }

  salvarRascunhoLote(automatico = false): void {
    const dados = this.formularioLote.getRawValue() as Record<string, string | number | boolean | null>;
    const id = this.rascunhoLoteAtualId ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const anterior = this.rascunhosLote.find((item) => item.id === id);
    const demaisItens = new Set(this.itensNotaAtual.map((item) => item.id));
    this.notaLoteAtualId ??= id;
    const {
      dataCompra, financeiroPendente, dataVencimentoCompra, contaPagamentoId, valorCompra,
      fornecedor, numeroNotaFiscal, status, valorVenda, contaBancariaId, areaProprietarioId, observacoes
    } = dados;
    const dadosGerais = {
      dataCompra, financeiroPendente, dataVencimentoCompra, contaPagamentoId, valorCompra,
      fornecedor, numeroNotaFiscal, status, valorVenda, contaBancariaId, areaProprietarioId, observacoes
    };
    const rascunho = { id, notaId: this.notaLoteAtualId, criadoEm: anterior?.criadoEm ?? new Date().toISOString(), arquivo: this.arquivoNotaFiscal || anterior?.arquivo || 'Preenchimento manual', dados };
    this.rascunhosLote = [rascunho, ...this.rascunhosLote.filter((item) => item.id !== id).map((item) =>
      demaisItens.has(item.id) ? { ...item, notaId: rascunho.notaId, dados: { ...item.dados, ...dadosGerais } } : item
    )];
    this.rascunhoLoteAtualId = id;
    localStorage.setItem('agrosys-entradas-lote-pendentes', JSON.stringify(this.rascunhosLote));
    this.formularioLote.markAsPristine();
    if (!automatico) this.mensagemLote = 'Entrada em lote salva para preenchimento e confirmação posterior.';
  }

  salvarItemNota(): void {
    if (!this.rascunhoLoteAtualId || this.loteEditandoIds.length || this.salvando || this.lendoNotaFiscal) return;
    this.salvarRascunhoLote(true);
    this.itemLoteSalvoId = this.rascunhoLoteAtualId;
    this.mensagemLote = '';
    this.erroLote = '';
  }

  get itensNotaAtual(): typeof this.rascunhosLote {
    if (this.loteEditandoIds.length) return [];
    if (this.notaLoteAtualId) {
      return this.rascunhosLote.filter((item) => item.notaId === this.notaLoteAtualId)
        .sort((a, b) => a.criadoEm.localeCompare(b.criadoEm)
          || String(a.dados['prefixoBrinco'] ?? '').localeCompare(String(b.dados['prefixoBrinco'] ?? ''), 'pt-BR', { numeric: true }));
    }
    if (!this.rascunhoLoteAtualId) return [];
    const nota = String(this.formularioLote.controls.numeroNotaFiscal.value ?? '').trim();
    const fornecedor = String(this.formularioLote.controls.fornecedor.value ?? '').trim().toLocaleLowerCase();
    return this.rascunhosLote.filter((item) =>
      item.id === this.rascunhoLoteAtualId || (!item.notaId && !!nota && !!fornecedor &&
      String(item.dados['numeroNotaFiscal'] ?? '').trim() === nota &&
      String(item.dados['fornecedor'] ?? '').trim().toLocaleLowerCase() === fornecedor)
    ).sort((a, b) => a.criadoEm.localeCompare(b.criadoEm));
  }

  get totalItensNotaAtual(): number {
    const salvos = this.itensNotaAtual.filter((item) => item.id !== this.rascunhoLoteAtualId)
      .reduce((total, item) => total + Number(item.dados['valorItem'] ?? 0), 0);
    return Math.round((salvos + Number(this.formularioLote.controls.valorItem.value ?? 0)) * 100) / 100;
  }

  get diferencaValorNota(): number {
    return (Math.round(Number(this.formularioLote.controls.valorCompra.value ?? 0) * 100) - Math.round(this.totalItensNotaAtual * 100)) / 100;
  }

  adicionarItemNota(): void {
    const atual = this.formularioLote.getRawValue();
    this.salvarRascunhoLote(true);
    const prefixoBase = String(atual.prefixoBrinco || 'ITEM').replace(/-(?:ITEM-?|I)\d+$/i, '');
    const prefixos = new Set(this.itensNotaAtual.map((item) => String(item.dados['prefixoBrinco']).toUpperCase()));
    let numeroItem = prefixos.size + 1;
    while (prefixos.has(`${prefixoBase}-ITEM-${numeroItem}`.toUpperCase())) numeroItem++;
    this.rascunhoLoteAtualId = null;
    this.formularioLote.patchValue({
      quantidade: null, prefixoBrinco: `${prefixoBase}-ITEM-${numeroItem}`, numeroInicial: 1,
      nome: '', raca: '', sexo: 'F', dataNascimento: '', pesoMedio: null,
      valorItem: null, pastoId: null
    });
    this.atualizarConfirmacaoFinanceira();
    this.mensagemLote = 'Novo item criado. Informe a quantidade, o sexo, a idade e os demais dados deste item.';
  }

  editarRascunhoLote(id: string, focarItem = false): void {
    if (this.salvando || this.lendoNotaFiscal) return;
    let rascunho = this.rascunhosLote.find((item) => item.id === id);
    if (!rascunho) return;
    if (!this.lendoNotaFiscal && !this.loteEditandoIds.length && this.formularioLote.dirty
      && this.rascunhoLoteAtualId !== id && this.itensNotaAtual.some((item) => item.id === id)) {
      this.salvarRascunhoLote(true);
      rascunho = this.rascunhosLote.find((item) => item.id === id) ?? rascunho;
    }
    this.loteEditandoIds = [];
    this.itemLoteSalvoId = null;
    this.notaLoteAtualId = rascunho.notaId;
    this.rascunhoLoteAtualId = id; this.arquivoNotaFiscal = rascunho.arquivo;
    const d = rascunho.dados;
    const numero = (chave: string): number | null => d[chave] === null || d[chave] === '' || d[chave] === undefined ? null : Number(d[chave]);
    const texto = (chave: string, padrao = ''): string => typeof d[chave] === 'string' ? d[chave] as string : padrao;
    this.formularioLote.reset({
      quantidade: numero('quantidade'), prefixoBrinco: texto('prefixoBrinco'), numeroInicial: numero('numeroInicial') ?? 1,
      nome: texto('nome'), especie: texto('especie', 'Bovino'), raca: texto('raca'), sexo: d['sexo'] === 'M' ? 'M' : 'F',
      dataNascimento: texto('dataNascimento'), dataCompra: texto('dataCompra'), financeiroPendente: d['financeiroPendente'] !== false,
      dataVencimentoCompra: texto('dataVencimentoCompra'), contaPagamentoId: numero('contaPagamentoId'), valorCompra: numero('valorCompra'), valorItem: numero('valorItem'),
      fornecedor: texto('fornecedor'), numeroNotaFiscal: texto('numeroNotaFiscal'), pesoMedio: numero('pesoMedio'),
      status: d['status'] === 'VENDIDO' || d['status'] === 'MORTO' ? d['status'] : 'ATIVO',
      valorVenda: numero('valorVenda'), contaBancariaId: numero('contaBancariaId'), areaProprietarioId: numero('areaProprietarioId'), pastoId: numero('pastoId'), observacoes: texto('observacoes')
    });
    this.atualizarConfirmacaoFinanceira();
    this.formularioLote.markAllAsTouched();
    this.erroLote = '';
    this.mensagemLote = 'Revise os itens, complete os campos e clique em “Dar entrada na nota”.';
    document.getElementById(focarItem ? 'dados-item-nota' : 'cadastro-lote')?.scrollIntoView({ behavior: 'smooth' });
  }

  excluirRascunhoLote(id: string, confirmar = true): void {
    if (this.salvando || this.lendoNotaFiscal) return;
    if (confirmar && !confirm('Excluir esta entrada em lote pendente?')) return;
    this.rascunhosLote = this.rascunhosLote.filter((item) => item.id !== id);
    localStorage.setItem('agrosys-entradas-lote-pendentes', JSON.stringify(this.rascunhosLote));
    if (this.rascunhoLoteAtualId === id) {
      this.rascunhoLoteAtualId = null;
      const proximo = this.itensNotaAtual[0];
      if (proximo) this.editarRascunhoLote(proximo.id);
      else this.cancelarEdicaoLote();
    }
  }

  salvarLote(): void {
    if (this.salvando || this.lendoNotaFiscal) return;
    this.mensagemLote = '';
    this.erroLote = '';
    if (this.formularioLote.invalid) {
      this.formularioLote.markAllAsTouched();
      if (!this.loteEditandoIds.length) this.salvarRascunhoLote(true);
      const pendentes: string[] = [];
      const c = this.formularioLote.controls;
      if (c.quantidade.invalid) pendentes.push('Quantidade (1 a 1.000)');
      if (c.prefixoBrinco.invalid) pendentes.push('Prefixo dos brincos');
      if (c.numeroInicial.invalid) pendentes.push('Número inicial');
      if (c.valorCompra.invalid) pendentes.push('Valor total da compra');
      if (c.valorItem.invalid) pendentes.push('Valor deste item');
      if (c.dataVencimentoCompra.invalid) pendentes.push('Data de vencimento');
      if (c.contaPagamentoId.invalid) pendentes.push('Conta de pagamento');
      if (c.fornecedor.invalid) pendentes.push('Fornecedor');
      if (c.pesoMedio.invalid) pendentes.push('Peso médio maior que zero');
      if (c.especie.invalid) pendentes.push('Espécie');
      if (c.sexo.invalid) pendentes.push('Sexo');
      if (c.areaProprietarioId.invalid) pendentes.push('Inscrição do proprietário');
      if (c.pastoId.invalid) pendentes.push('Pasto de entrada');
      if (c.nome.invalid) pendentes.push('Nome (máximo de 100 caracteres)');
      if (c.raca.invalid) pendentes.push('Raça');
      if (c.numeroNotaFiscal.invalid) pendentes.push('Número da nota fiscal');
      if (c.observacoes.invalid) pendentes.push('Observações (máximo de 2.000 caracteres)');
      const acao = this.loteEditandoIds.length ? 'salvar as alterações' : 'cadastrar os animais';
      this.erroLote = `Não foi possível ${acao}. Corrija os seguintes campos: ${pendentes.join(', ')}.`;
      this.erro = this.erroLote;
      return;
    }
    if (this.formularioLote.controls.status.value === 'VENDIDO' && (!this.formularioLote.controls.valorVenda.value || !this.formularioLote.controls.contaBancariaId.value)) {
      const faltando = [
        !this.formularioLote.controls.valorVenda.value ? 'Valor da venda' : '',
        !this.formularioLote.controls.contaBancariaId.value ? 'Conta de recebimento' : ''
      ].filter(Boolean);
      this.erroLote = `Para salvar o lote com status Vendido, preencha: ${faltando.join(', ')}.`;
      this.erro = this.erroLote;
      return;
    }
    const editandoLote = this.loteEditandoIds.length > 0;
    const demaisItens = this.itensNotaAtual.filter((item) => item.id !== this.rascunhoLoteAtualId);
    for (const { dados } of demaisItens) {
      const faltando: string[] = [];
      const quantidade = Number(dados['quantidade']);
      if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 1000) faltando.push('Quantidade (1 a 1.000)');
      if (!String(dados['prefixoBrinco'] ?? '').trim()) faltando.push('Prefixo dos brincos');
      if (!Number.isInteger(Number(dados['numeroInicial'])) || Number(dados['numeroInicial']) < 1) faltando.push('Número inicial');
      if (!(Number(dados['valorItem']) >= 0.01)) faltando.push('Valor deste item');
      if (!(Number(dados['pesoMedio']) >= 0.01)) faltando.push('Peso médio');
      if (!this.pastosProprietarioLote.some((pasto) => pasto.id === Number(dados['pastoId']))) faltando.push('Pasto de entrada');
      if (faltando.length) {
        this.erroLote = `Use “Editar item” em ${dados['prefixoBrinco'] || 'Item sem prefixo'} e revise: ${faltando.join(', ')}.`;
        return;
      }
    }
    if (!editandoLote && this.diferencaValorNota !== 0) {
      this.erroLote = `A soma dos itens é ${this.totalItensNotaAtual.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}, mas o total da nota é ${Number(this.formularioLote.controls.valorCompra.value ?? 0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}. Ajuste a diferença de ${Math.abs(this.diferencaValorNota).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}.`;
      return;
    }
    this.erro = '';
    const valor = this.formularioLote.getRawValue();
    const dadosLote = {
      quantidade: Number(valor.quantidade), prefixoBrinco: valor.prefixoBrinco?.trim() ?? '',
      numeroInicial: Number(valor.numeroInicial), especie: valor.especie ?? 'Bovino',
      nome: valor.nome?.trim() || null, raca: valor.raca?.trim() || null, sexo: valor.sexo ?? 'F', pesoMedio: Number(valor.pesoMedio),
      dataNascimento: valor.dataNascimento || null, dataCompra: valor.dataCompra || null,
      financeiroPendente: valor.financeiroPendente !== false,
      dataVencimentoCompra: valor.dataVencimentoCompra || null, contaPagamentoId: valor.contaPagamentoId,
      valorCompra: valor.valorItem, valorTotalNota: valor.valorCompra, fornecedor: valor.fornecedor?.trim() || null,
      numeroNotaFiscal: valor.numeroNotaFiscal?.trim() || null,
      status: valor.status ?? 'ATIVO', valorVenda: valor.valorVenda, contaBancariaId: valor.contaBancariaId,
      areaId: Number(valor.areaProprietarioId), pastoId: valor.pastoId, observacoes: valor.observacoes?.trim() || null
    };
    const dadosItens = demaisItens.map(({ dados }) => ({
      ...dadosLote,
      quantidade: Number(dados['quantidade']), prefixoBrinco: String(dados['prefixoBrinco']).trim(),
      numeroInicial: Number(dados['numeroInicial']), nome: String(dados['nome'] ?? '').trim() || null,
      especie: String(dados['especie'] || 'Bovino'), raca: String(dados['raca'] ?? '').trim() || null,
      sexo: String(dados['sexo'] || 'F'), pesoMedio: Number(dados['pesoMedio']),
      dataNascimento: String(dados['dataNascimento'] ?? '') || null,
      valorCompra: Number(dados['valorItem']), pastoId: Number(dados['pastoId'])
    }));
    const lotesDaNota = [dadosLote, ...dadosItens];
    if (new Set(lotesDaNota.map((item) => item.prefixoBrinco.toUpperCase())).size !== lotesDaNota.length) {
      this.erroLote = 'Informe um prefixo de brincos diferente para cada item da nota.';
      return;
    }
    const rascunhosLancados = new Set(this.itensNotaAtual.map((item) => item.id));
    if (this.rascunhoLoteAtualId) rascunhosLancados.add(this.rascunhoLoteAtualId);
    this.salvando = true;
    const requisicao = editandoLote
      ? this.service.atualizarLote({ ...dadosLote, animalIds: this.loteEditandoIds })
      : dadosItens.length ? this.service.criarLotesDaNota(lotesDaNota) : this.service.criarLote(dadosLote);
    requisicao.subscribe({
        next: (resultado) => {
          this.mensagem = editandoLote ? `Lote com ${resultado.quantidade} animais atualizado com sucesso.` : `${resultado.quantidade} animais cadastrados com sucesso.`;
          const prefixoResultado = !dadosItens.length && 'prefixoBrinco' in resultado ? resultado.prefixoBrinco : undefined;
          const prefixoAjustado = prefixoResultado && prefixoResultado !== valor.prefixoBrinco
            ? ` A letra do brinco foi alterada automaticamente de ${valor.prefixoBrinco} para ${prefixoResultado}, pois já existia um brinco igual.`
            : '';
          this.mensagemLote = editandoLote ? `Lote atualizado com sucesso: ${resultado.quantidade} animais alterados.` : `Entrada registrada. ${resultado.quantidade} animal(is) cadastrado(s) em ${lotesDaNota.length} item(ns).${prefixoAjustado}`;
        this.salvando = false;
        this.rascunhosLote = this.rascunhosLote.filter((item) => !rascunhosLancados.has(item.id));
        localStorage.setItem('agrosys-entradas-lote-pendentes', JSON.stringify(this.rascunhosLote));
        this.rascunhoLoteAtualId = null;
        this.notaLoteAtualId = undefined;
        this.formularioLote.reset({ quantidade: null, prefixoBrinco: '', numeroInicial: 1, nome: '', especie: 'Bovino', raca: '', sexo: 'F', dataNascimento: '', dataCompra: '', financeiroPendente: true, dataVencimentoCompra: '', contaPagamentoId: null, valorCompra: null, fornecedor: '', numeroNotaFiscal: '', pesoMedio: null, status: 'ATIVO', valorVenda: null, contaBancariaId: null, pastoId: null, observacoes: '' });
        this.loteEditandoIds = [];
        this.arquivoNotaFiscal = ''; this.atualizarConfirmacaoFinanceira();
        this.listar(); this.listarAreas(); this.listarPastos(); this.gerarRelatorios(); this.carregarFinanceiro();
      },
      error: (e: HttpErrorResponse) => { this.erroLote = this.mensagemApi(e, this.loteEditandoIds.length ? 'Não foi possível salvar as alterações do lote.' : 'Não foi possível cadastrar o lote.'); this.erro = this.erroLote; this.salvando = false; }
    });
  }

  get total(): number { return this.totalEstoqueInscricoes; }
  get valorUnitarioLote(): number | null {
    const total = this.formularioLote.controls.valorItem.value;
    const quantidade = this.formularioLote.controls.quantidade.value;
    return total && quantidade && quantidade > 0 ? total / quantidade : null;
  }
  get animaisTransferencia(): Animal[] {
    const origemPastoId = Number(this.localOrigemTransferencia) || null;
    const faixa = this.filtroFaixaIdadeTransferencia;
    const sexo = this.filtroSexoTransferencia;
    return this.animais.filter((animal) => animal.status === 'ATIVO' &&
      (!sexo || animal.sexo === sexo) &&
      (!faixa || (this.faixaIdadeAnimal(animal) || IDADE_NAO_INFORMADA) === faixa) &&
      (!origemPastoId || animal.pastoId === origemPastoId))
      .sort((a,b)=>a.sexo.localeCompare(b.sexo)||this.ordemFaixaEtaria(a)-this.ordemFaixaEtaria(b)||a.brinco.localeCompare(b.brinco));
  }
  get pastosDestinoTransferencia() {
    return this.pastosUnicosTransferencia.filter((pasto) => String(pasto.id) !== this.localOrigemTransferencia);
  }
  get pastosUnicosTransferencia(): Pasto[] { return [...new Map(this.pastosDisponiveis.map((pasto) => [pasto.id, pasto])).values()]; }
  chaveLocal(pasto:Pasto):string{return `${pasto.areaId}:${pasto.id}`;}
  private lerLocalTransferencia(chave:string):{areaId:number;pastoId:number}|null{const[area,pasto]=chave.split(':').map(Number);return area&&pasto?{areaId:area,pastoId:pasto}:null;}
  private ordemFaixaEtaria(animal:Animal):number{const idade=this.idadeMesesAnimal(animal);return idade===null?99:Math.min(Math.floor(idade/12),4);}
  get todosAnimaisTransferenciaSelecionados(): boolean {
    return !!this.animaisTransferencia.length && this.animaisTransferencia.every((animal) =>
      !!animal.id && this.animaisSelecionadosTransferencia.has(animal.id));
  }

  alterarPastoOrigemTransferencia(): void {
    this.animaisSelecionadosTransferencia.clear();
    if (this.localDestinoTransferencia === this.localOrigemTransferencia) this.localDestinoTransferencia = '';
  }

  alternarAnimalTransferencia(animalId: number, selecionado: boolean): void {
    if (selecionado) this.animaisSelecionadosTransferencia.add(animalId);
    else this.animaisSelecionadosTransferencia.delete(animalId);
  }

  alternarTodosAnimaisTransferencia(selecionado: boolean): void {
    for (const animal of this.animaisTransferencia) {
      if (!animal.id) continue;
      if (selecionado) this.animaisSelecionadosTransferencia.add(animal.id);
      else this.animaisSelecionadosTransferencia.delete(animal.id);
    }
  }

  transferirAnimais(): void {
    const ids = this.animaisTransferencia.flatMap(({ id }) => id && this.animaisSelecionadosTransferencia.has(id) ? [id] : []);
    if (!ids.length) { this.erro = 'Selecione ao menos um animal para transferir.'; return; }
    const pastoDestinoId = Number(this.localDestinoTransferencia);
    if (!pastoDestinoId) { this.erro = 'Selecione o pasto de destino.'; return; }
    this.erro = '';
    this.mensagem = '';
    this.transferindo = true;
    this.service.transferir(ids, pastoDestinoId).subscribe({
      next: (resultado) => {
        this.mensagem = `${resultado.quantidade} animal(is) transferido(s) com sucesso.`;
        this.animaisSelecionadosTransferencia.clear();
        this.transferindo = false;
        this.listar();
        this.listarAreas();
        this.listarPastos();
        this.gerarRelatorios();
      },
      error: (e: HttpErrorResponse) => {
        this.erro = this.mensagemApi(e, 'Não foi possível transferir os animais.');
        this.transferindo = false;
      }
    });
  }
  get animaisSemPasto(): Animal[] { return this.animais.filter((animal) => !animal.pastoId); }
  get animaisRelatorioFiltrados(): Animal[] {
    const status = this.filtroStatusAnimaisRelatorio;
    const sexo = this.filtroSexoAnimaisRelatorio;
    const faixa = this.filtroFaixaIdadeAnimaisRelatorio;
    const inscricaoId = this.filtroInscricaoAnimaisRelatorio;
    return this.animais
      .filter((animal) => (status === 'TODOS' || animal.status === status) &&
        (!sexo || animal.sexo === sexo) &&
        (inscricaoId === null || animal.areaId === inscricaoId) &&
        (!faixa || (this.faixaIdadeAnimal(animal) || IDADE_NAO_INFORMADA) === faixa))
      .sort((a,b)=>a.brinco.localeCompare(b.brinco,'pt-BR',{numeric:true,sensitivity:'base'}));
  }
  get pesoTotalAnimaisRelatorio():number{return this.animaisRelatorioFiltrados.reduce((t,a)=>t+Number(a.peso??0),0);}
  get valorTotalAnimaisRelatorio():number{return this.animaisRelatorioFiltrados.reduce((t,a)=>t+Number(a.valorCompra??0),0);}
  get femeas(): number { return this.animaisEstoque.filter(a => a.status === 'ATIVO' && a.sexo === 'F').length; }
  get machos(): number { return this.animaisEstoque.filter(a => a.status === 'ATIVO' && a.sexo === 'M').length; }

  get animaisCadastroFiltrados(): Animal[] {
    return this.animais
      .filter((animal) => (!this.filtroAquisicaoInicioAplicado || !!animal.dataCompra && animal.dataCompra >= this.filtroAquisicaoInicioAplicado)
        && (!this.filtroAquisicaoFimAplicado || !!animal.dataCompra && animal.dataCompra <= this.filtroAquisicaoFimAplicado))
      .sort((a, b) => {
        if (!a.dataCompra && !b.dataCompra) return Number(b.id ?? 0) - Number(a.id ?? 0);
        if (!a.dataCompra) return 1;
        if (!b.dataCompra) return -1;
        return b.dataCompra.localeCompare(a.dataCompra) || Number(b.id ?? 0) - Number(a.id ?? 0);
      });
  }

  get gruposCadastroAnimais() {
    return this.agruparAnimais(this.filtroPastoCadastroAplicado);
  }

  private agruparAnimais(pastoId: number | null = null) {
    const grupos = new Map<string, { chave: string; prefixo: string; animais: Animal[]; ehLote: boolean }>();
    for (const animal of this.animaisCadastroFiltrados) {
      if (pastoId !== null && animal.pastoId !== pastoId) continue;
      const prefixo = animal.brinco.match(/^(.*)-\d+$/)?.[1];
      const chave = prefixo ? `lote:${prefixo}|${animal.numeroNotaFiscal ?? ''}|${animal.dataCompra ?? ''}` : `animal:${animal.id}`;
      const existente = grupos.get(chave);
      if (existente) existente.animais.push(animal);
      else grupos.set(chave, { chave, prefixo: prefixo ?? animal.brinco, animais: [animal], ehLote: false });
    }
    return [...grupos.values()].map((grupo) => ({ ...grupo, ehLote: grupo.animais.length > 1 }));
  }

  get lotesCadastrados(): { chave: string; prefixo: string; animais: Animal[]; ehLote: boolean }[] {
    const termo = this.buscaLoteCadastrado.trim().toLocaleLowerCase();
    return this.agruparAnimais().filter((grupo) => grupo.chave.startsWith('lote:') && (!termo ||
      grupo.prefixo.toLocaleLowerCase().includes(termo) ||
      String(grupo.animais[0].numeroNotaFiscal ?? '').toLocaleLowerCase().includes(termo) ||
      String(grupo.animais[0].fornecedor ?? '').toLocaleLowerCase().includes(termo)));
  }

  editarLoteCadastrado(grupo: { prefixo: string; animais: Animal[] }): void {
    const animais = grupo.animais;
    const primeiro = animais[0];
    this.loteEditandoIds = animais.flatMap((animal) => animal.id ? [animal.id] : []);
    const numeros = animais.map((animal) => Number(animal.brinco.match(/-(\d+)$/)?.[1])).filter(Number.isFinite);
    this.rascunhoLoteAtualId = null;
    this.notaLoteAtualId = undefined;
    this.formularioLote.reset({
      quantidade: animais.length, prefixoBrinco: grupo.prefixo, numeroInicial: numeros.length ? Math.min(...numeros) : 1,
      nome: primeiro.nome ?? '', especie: primeiro.especie, raca: primeiro.raca ?? '', sexo: primeiro.sexo,
      dataNascimento: primeiro.dataNascimento ?? '', dataCompra: primeiro.dataCompra ?? '', financeiroPendente: true,
      dataVencimentoCompra: '', contaPagamentoId: null, valorCompra: this.valorTotalGrupo(animais), valorItem: this.valorTotalGrupo(animais),
      fornecedor: primeiro.fornecedor ?? '', numeroNotaFiscal: primeiro.numeroNotaFiscal ?? '', pesoMedio: primeiro.peso,
      status: primeiro.status, valorVenda: null, contaBancariaId: null,
      areaProprietarioId: primeiro.areaId ?? null, pastoId: primeiro.pastoId ?? null, observacoes: primeiro.observacoes ?? ''
    });
    this.atualizarConfirmacaoFinanceira();
    this.mensagemLote = `Editando o lote ${grupo.prefixo}. As alterações serão aplicadas aos ${animais.length} animais.`;
    document.getElementById('cadastro-lote')?.scrollIntoView({ behavior: 'smooth' });
  }

  adicionarGrupoAoLote(grupo: { prefixo: string; animais: Animal[] }): void {
    const primeiro = grupo.animais[0];
    const prefixoBase = grupo.prefixo.replace(/-ITEM-?\d+$/i, '');
    const gruposDaNota = this.agruparAnimais().filter((item) =>
      item.animais[0].numeroNotaFiscal === primeiro.numeroNotaFiscal && item.animais[0].fornecedor === primeiro.fornecedor
    ).length;
    this.loteEditandoIds = [];
    this.rascunhoLoteAtualId = null;
    this.notaLoteAtualId = undefined;
    this.erroLote = '';
    this.formularioLote.reset({
      quantidade: null, prefixoBrinco: `${prefixoBase}-ITEM-${gruposDaNota + 1}`, numeroInicial: 1,
      nome: primeiro.nome ?? '', especie: primeiro.especie, raca: primeiro.raca ?? '', sexo: 'F',
      dataNascimento: '', dataCompra: primeiro.dataCompra ?? '', financeiroPendente: true,
      dataVencimentoCompra: '', contaPagamentoId: null, valorCompra: null, valorItem: null,
      fornecedor: primeiro.fornecedor ?? '', numeroNotaFiscal: primeiro.numeroNotaFiscal ?? '', pesoMedio: null,
      status: 'ATIVO', valorVenda: null, contaBancariaId: null,
      areaProprietarioId: primeiro.areaId ?? null, pastoId: primeiro.pastoId ?? null, observacoes: primeiro.observacoes ?? ''
    });
    this.atualizarConfirmacaoFinanceira();
    this.mensagemLote = `Novo grupo da NF ${primeiro.numeroNotaFiscal || 'sem número'}. Informe quantidade, sexo, idade e peso dos animais.`;
    document.getElementById('cadastro-lote')?.scrollIntoView({ behavior: 'smooth' });
  }

  cancelarEdicaoLote(): void {
    this.loteEditandoIds = [];
    this.rascunhoLoteAtualId = null;
    this.notaLoteAtualId = undefined;
    this.arquivoNotaFiscal = '';
    this.formularioLote.reset({ quantidade: null, prefixoBrinco: '', numeroInicial: 1, nome: '', especie: 'Bovino', raca: '', sexo: 'F', dataNascimento: '', dataCompra: '', financeiroPendente: true, dataVencimentoCompra: '', contaPagamentoId: null, valorCompra: null, fornecedor: '', numeroNotaFiscal: '', pesoMedio: null, status: 'ATIVO', valorVenda: null, contaBancariaId: null, areaProprietarioId: null, pastoId: null, observacoes: '' });
    this.mensagemLote = '';
    this.erroLote = '';
    this.atualizarConfirmacaoFinanceira();
  }

  resumoSexoIdadeLote(animais: Animal[]): string {
    const resumoSexo = (sexo: Sexo, rotulo: string): string | null => {
      const selecionados = animais.filter((animal) => animal.sexo === sexo);
      if (!selecionados.length) return null;
      const faixas = new Map<string, number>();
      for (const animal of selecionados) {
        const faixa = this.faixaIdadeAnimal(animal) || 'Idade não informada';
        faixas.set(faixa, (faixas.get(faixa) ?? 0) + 1);
      }
      const idades = [...faixas].map(([faixa, total]) => `${faixa}: ${total}`).join(', ');
      return `${rotulo}: ${selecionados.length} (${idades})`;
    };
    return [resumoSexo('M', 'Machos'), resumoSexo('F', 'Fêmeas')].filter((item): item is string => !!item).join(' · ');
  }

  descricaoInscricaoLote(animal: Animal): string {
    return animal.areaNome || '—';
  }

  alternarLote(chave: string): void {
    if (this.lotesAbertos.has(chave)) this.lotesAbertos.delete(chave);
    else this.lotesAbertos.add(chave);
  }

  valorTotalGrupo(animais: Animal[]): number | null {
    const valores = animais.map((animal) => animal.valorCompra).filter((valor): valor is number => valor !== null && valor !== undefined);
    return valores.length ? valores.reduce((total, valor) => total + valor, 0) : null;
  }

  buscarAnimais(): void {
    if (this.filtroAquisicaoInicio && this.filtroAquisicaoFim && this.filtroAquisicaoInicio > this.filtroAquisicaoFim) {
      this.erro = 'A Data Inicial não pode ser posterior à Data Final.';
      return;
    }
    this.filtroAquisicaoInicioAplicado = this.filtroAquisicaoInicio;
    this.filtroAquisicaoFimAplicado = this.filtroAquisicaoFim;
    this.filtroPastoCadastroAplicado = this.filtroPastoCadastro;
    this.listar();
  }

  listar(): void {
    const consulta = ++this.consultaAnimais;
    const produtorId = this.sessao?.produtor.id;
    this.carregando = true;
    this.erro = '';
    const estoque = this.service.listar();
    const temFiltro = this.busca.trim() || this.filtroAquisicaoInicioAplicado || this.filtroAquisicaoFimAplicado;
    const dados = temFiltro ? forkJoin({
      estoque,
      animais: this.service.listar(this.busca, this.filtroAquisicaoInicioAplicado, this.filtroAquisicaoFimAplicado)
    }) : estoque.pipe(map(animais => ({ estoque: animais, animais })));
    dados.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ estoque, animais }) => {
        if (consulta !== this.consultaAnimais || produtorId !== this.sessao?.produtor.id) return;
        this.animaisEstoque = estoque;
        this.animais = animais;
        this.carregando = false;
      },
      error: () => {
        if (consulta !== this.consultaAnimais || produtorId !== this.sessao?.produtor.id) return;
        this.erro = 'Não foi possível carregar os animais. Verifique se a API está ativa.';
        this.carregando = false;
      }
    });
  }

  salvar(): void {
    this.tentouSalvar = true;
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      this.erro = `Preencha os campos obrigatórios: ${this.camposObrigatoriosPendentes.join(', ')}.`;
      return;
    }
    if (this.formulario.controls.status.value === 'VENDIDO' && (!this.formulario.controls.valorVenda.value || !this.formulario.controls.contaBancariaId.value)) {
      this.erro = 'Para vender o animal, informe o valor da venda e a conta bancária de recebimento.';
      return;
    }
    this.salvando = true;
    this.erro = '';
    const valor = this.formulario.getRawValue();
    const animal: Animal = {
      ...valor,
      nome: valor.nome.trim() || null,
      raca: valor.raca.trim() || null,
      dataNascimento: valor.dataNascimento || null,
      dataCompra: valor.dataCompra || null,
      dataVencimentoCompra: valor.dataVencimentoCompra || null,
      contaPagamentoId: valor.contaPagamentoId,
      valorCompra: valor.valorCompra,
      fornecedor: valor.fornecedor.trim() || null,
      numeroNotaFiscal: valor.numeroNotaFiscal.trim() || null,
      peso: valor.peso,
      observacoes: valor.observacoes.trim() || null
    };
    const requisicao = this.editandoId
      ? this.service.atualizar(this.editandoId, animal)
      : this.service.criar(animal);
    requisicao.subscribe({
      next: () => {
        this.mensagem = this.editandoId ? 'Animal atualizado com sucesso.' : 'Animal cadastrado com sucesso.';
        this.salvando = false;
        this.cancelarEdicao();
        this.listar();
        this.listarAreas();
        this.listarPastos();
        this.gerarRelatorios();
        this.carregarGrafico();
        this.carregarFinanceiro();
        setTimeout(() => this.mensagem = '', 3500);
      },
      error: (e: HttpErrorResponse) => {
        this.erro = e.error?.mensagem ?? 'Não foi possível salvar o animal.';
        this.salvando = false;
      }
    });
  }

  alterarOrigemAnimal():void {
    const compra=this.formulario.controls.origem.value==='COMPRA';
    const obrigatorio=compra?[Validators.required]:[];
    this.formulario.controls.dataCompra.setValidators(obrigatorio);
    this.formulario.controls.valorCompra.setValidators(compra?[Validators.required,Validators.min(0.01),Validators.max(9999999999.99)]:[]);
    this.formulario.controls.fornecedor.setValidators(compra?[Validators.required,Validators.maxLength(150)]:[Validators.maxLength(150)]);
    this.formulario.controls.dataVencimentoCompra.setValidators(compra&&!this.editandoId?[Validators.required]:[]);
    this.formulario.controls.contaPagamentoId.setValidators(compra&&!this.editandoId?[Validators.required]:[]);
    if(!compra)this.formulario.patchValue({dataCompra:'',dataVencimentoCompra:'',contaPagamentoId:null,valorCompra:null,fornecedor:'',numeroNotaFiscal:''},{emitEvent:false});
    for(const controle of [this.formulario.controls.dataCompra,this.formulario.controls.valorCompra,this.formulario.controls.fornecedor,this.formulario.controls.dataVencimentoCompra,this.formulario.controls.contaPagamentoId])controle.updateValueAndValidity({emitEvent:false});
  }

  editar(animal: Animal): void {
    this.editandoId = animal.id ?? null;
    this.exibindoFormularioAnimal = true;
    this.formulario.controls.dataVencimentoCompra.clearValidators();
    this.formulario.controls.contaPagamentoId.clearValidators();
    this.formulario.controls.dataVencimentoCompra.updateValueAndValidity();
    this.formulario.controls.contaPagamentoId.updateValueAndValidity();
    this.formulario.setValue({
      brinco: animal.brinco,
      nome: animal.nome ?? '',
      especie: animal.especie,
      raca: animal.raca ?? '',
      sexo: animal.sexo,
      origem: animal.origem??'COMPRA',
      dataNascimento: animal.dataNascimento ?? '',
      dataCompra: animal.dataCompra ?? '',
      dataVencimentoCompra: '',
      contaPagamentoId: null,
      valorCompra: animal.valorCompra ?? null,
      fornecedor: animal.fornecedor ?? '',
      numeroNotaFiscal: animal.numeroNotaFiscal ?? '',
      peso: animal.peso,
      status: animal.status,
      areaId: animal.areaId ?? null,
      pastoId: animal.pastoId ?? null,
      valorVenda: animal.valorVenda ?? null,
      contaBancariaId: animal.contaBancariaId ?? null,
      observacoes: animal.observacoes ?? ''
    });
    this.alterarOrigemAnimal();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  visualizarAnimal(animal: Animal): void {
    this.animalVisualizadoId = this.animalVisualizadoId === animal.id ? null : (animal.id ?? null);
  }

  cancelarEdicao(): void {
    this.editandoId = null;
    this.exibindoFormularioAnimal = false;
    this.tentouSalvar = false;
    this.erro = '';
    this.formulario.reset({
      brinco: '', nome: '', especie: 'Bovino', raca: '', sexo: 'F', origem:'COMPRA',
      dataNascimento: '', dataCompra: '', dataVencimentoCompra: '', contaPagamentoId: null, valorCompra: null, fornecedor: '', numeroNotaFiscal: '',
      peso: null, status: 'ATIVO', observacoes: ''
      , areaId: null, pastoId: null, valorVenda: null, contaBancariaId: null
    });
    this.alterarOrigemAnimal();
  }

  novoAnimal(): void {
    this.cancelarEdicao();
    this.exibindoFormularioAnimal = true;
    setTimeout(() => document.getElementById('cadastro-animais')?.scrollIntoView({ behavior: 'smooth' }));
  }

  excluir(animal: Animal): void {
    if (!animal.id || !confirm(`Deseja realmente excluir o animal ${animal.nome || animal.brinco}? Esta ação não poderá ser desfeita.`)) return;
    this.erro = '';
    this.mensagem = '';
    this.service.excluir(animal.id).subscribe({
      next: () => {
        if (this.editandoId === animal.id) this.cancelarEdicao();
        if (this.animalVisualizadoId === animal.id) this.animalVisualizadoId = null;
        this.mensagem = 'Animal excluído com sucesso.';
        this.listar(); this.listarAreas(); this.listarPastos(); this.gerarRelatorios(); this.carregarGrafico(); this.carregarFinanceiro();
      },
      error: (e: HttpErrorResponse) => this.erro = this.mensagemApi(e, 'Não foi possível excluir o animal.')
    });
  }

  statusLabel(status: StatusAnimal): string {
    return { ATIVO: 'Ativo', VENDIDO: 'Vendido', MORTO: 'Morto' }[status];
  }

  private mensagemApi(erro: HttpErrorResponse, fallback: string): string {
    const mensagem = erro.error?.mensagem;
    const erros = erro.error?.erros as Record<string, string[] | undefined> | undefined;
    const nomesCampos: Record<string, string> = {
      quantidade: 'Quantidade', prefixoBrinco: 'Prefixo dos brincos', numeroInicial: 'Número inicial',
      nome: 'Nome', especie: 'Espécie', raca: 'Raça', sexo: 'Sexo', dataNascimento: 'Data de nascimento',
      dataCompra: 'Data da compra', financeiroPendente: 'Confirmação financeira', dataVencimentoCompra: 'Data de vencimento',
      contaPagamentoId: 'Conta de pagamento', valorCompra: 'Valor total da compra', fornecedor: 'Fornecedor',
      numeroNotaFiscal: 'Número da nota fiscal', pesoMedio: 'Peso médio', status: 'Status', valorVenda: 'Valor da venda',
      contaBancariaId: 'Conta de recebimento', areaId: 'Produtor / propriedade', pastoId: 'Pasto de entrada',
      observacoes: 'Observações', animalIds: 'Animais do lote'
    };
    const traduzir = (texto: string): string => /^required$/i.test(texto.trim()) ? 'campo obrigatório não preenchido' : texto;
    const detalhes = erros ? Object.entries(erros).flatMap(([campo, mensagens]) =>
      (mensagens ?? []).filter(Boolean).map((detalhe) => `${nomesCampos[campo] ?? campo}: ${traduzir(detalhe)}`)
    ).join('; ') : '';
    return [mensagem || fallback, detalhes].filter(Boolean).join(' — ');
  }

  get camposObrigatoriosPendentes(): string[] {
    const campos: string[] = [];
    if (this.formulario.controls.brinco.invalid) campos.push('Brinco');
    if (this.formulario.controls.especie.invalid) campos.push('Espécie');
    if (this.formulario.controls.sexo.invalid) campos.push('Sexo');
    if (this.formulario.controls.status.invalid) campos.push('Status');
    if (this.formulario.controls.origem.invalid) campos.push('Origem');
    if (this.formulario.controls.valorCompra.invalid) campos.push('Valor da compra');
    if (this.formulario.controls.dataVencimentoCompra.invalid) campos.push('Data de vencimento');
    if (this.formulario.controls.contaPagamentoId.invalid) campos.push('Conta de pagamento');
    if (this.formulario.controls.fornecedor.invalid) campos.push('Fornecedor');
    if (this.formulario.controls.pastoId.invalid) campos.push('Pasto');
    return campos;
  }

  get idadeMeses(): number | null {
    return this.calcularIdadeMeses(this.formulario.controls.dataNascimento.value);
  }

  get idadeMesesLote(): number | null {
    return this.calcularIdadeMeses(this.formularioLote.controls.dataNascimento.value);
  }

  get faixaIdade(): string { return this.faixaIdadeMeses(this.idadeMeses); }
  get faixaIdadeLote(): string { return this.faixaIdadeMeses(this.idadeMesesLote); }

  idadeMesesAnimal(animal: Animal): number | null {
    return this.calcularIdadeMeses(animal.dataNascimento);
  }

  faixaIdadeAnimal(animal: Animal): string { return this.faixaIdadeMeses(this.idadeMesesAnimal(animal)); }

  private faixaIdadeMeses(idade: number | null): string {
    if (idade === null) return '';
    return FAIXAS_IDADE.find(({ limite }) => idade <= limite)?.rotulo ?? '';
  }

  private calcularIdadeMeses(dataNascimento: string | null | undefined): number | null {
    if (!dataNascimento) return null;
    const partes = dataNascimento.split('-').map(Number);
    if (partes.length !== 3 || partes.some((parte) => !Number.isFinite(parte))) return null;
    const [ano, mes, dia] = partes as [number, number, number];
    const hoje = new Date();
    let meses = (hoje.getFullYear() - ano) * 12 + (hoje.getMonth() + 1 - mes);
    if (hoje.getDate() < dia) meses--;
    return Math.max(0, meses);
  }

  private nascimentoPelaIdade(idade: number): string | null {
    if (!Number.isSafeInteger(idade) || idade < 0) return null;
    const hoje = new Date();
    const mesNascimento = hoje.getMonth() - idade;
    const nascimento = new Date(hoje.getFullYear(), mesNascimento, 1);
    const ano = nascimento.getFullYear();
    if (!Number.isFinite(ano) || ano < 1000) return null;
    const ultimoDia = new Date(ano, nascimento.getMonth() + 1, 0).getDate();
    const dia = Math.min(hoje.getDate(), ultimoDia);
    return `${ano}-${String(nascimento.getMonth() + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
  }
}
