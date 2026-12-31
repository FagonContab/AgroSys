import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface ContaBancaria { id:number; nome:string; banco:string; agencia:string|null; conta:string|null; saldoInicial:number; saldo:number; principal:boolean; }
export interface FornecedorCliente { id:number; nome:string; documento:string|null; telefone:string|null; endereco:string|null; cliente:boolean; fornecedor:boolean; ativo:boolean; }
export interface Lancamento { id:number; contaBancariaId:number; tipo:'ENTRADA'|'SAIDA'|'COMPRA_GADO'; categoria:string; subcategoria:string|null; descricao:string; fornecedorClienteId:number|null; fornecedorCliente:string; valor:number; dataLancamento:string; dataVencimento:string; dataEfetivacao:string|null; contaNome:string; animalId?:number|null; brinco?:string; areaId:number|null; areaNome?:string; pastoId:number|null; pastoNome?:string; tipoVinculoGado?:TipoVinculoGado|null; vinculoGadoId?:number|null; descricaoVinculoGado?:string|null; }
export type TipoVinculoGado = 'COMPRA' | 'VENDA';
export interface MovimentoGado {
  tipo: TipoVinculoGado;
  id: number;
  notaFiscal: string | null;
  parceiro: string | null;
  referencia: string | null;
  inscricao: string | null;
  quantidade: number;
  status: 'RASCUNHO' | 'CONCLUIDA' | null;
}
export interface CustoLocalizacao { areaId:number; areaNome:string; inscricao:string; pastoId:number|null; pastoNome:string|null; custo:number; }
export interface TituloFinanceiro { id:number; tipo:'RECEBER'|'PAGAR'; fornecedor:string; dataVencimento:string; valor:number; }
export interface MovimentoExtrato { id:number; data:string; descricao:string; favorecido:string; entrada:number; saida:number; saldo:number; }
export interface ExtratoBancario { conta:{id:number;nome:string;banco:string;agencia:string|null;numero:string|null}; saldoInicial:number; saldoFinal:number; movimentos:MovimentoExtrato[]; }
export interface LinhaDre { categoria:string; valor:number; detalhes:{nome:string; valor:number}[]; }
export interface AnimalVendidoDre { id:number; brinco:string; sexo:'M'|'F'; dataCompra:string|null; dataVenda:string; idadeMeses:number|null; valorCompra:number; valorVenda:number; resultado:number; }
export interface DemonstrativoVendas { dataInicio:string; dataFim:string; animais:AnimalVendidoDre[]; totalCompras:number; totalVendas:number; totalResultado:number; }
export interface ResultadoInscricaoLinha { areaId:number;areaNome:string;inscricao:string;animaisAtivos:number;pesoAtivo:number;custoAtivos:number;custoCompraKg:number|null;animaisVendidos:number;custoVendidos:number;receitaVendas:number;receitasOutras:number;despesasOperacionais:number;resultadoRealizado:number;margemRealizada:number|null;valorEstoqueEstimado:number|null;resultadoProjetado:number|null;resultadoEconomico:number|null; }
export interface ResultadoInscricoes { dataInicio:string;dataFim:string;precoKg:number|null;despesasSemInscricao:number;animaisSemInscricao:number;inscricoes:ResultadoInscricaoLinha[]; }
export interface Dre { dataInicio:string; dataFim:string; receitas:LinhaDre[]; despesas:LinhaDre[]; totalReceitas:number; totalDespesas:number; resultado:number; animaisVendidos:AnimalVendidoDre[]; }
export interface DreAnalise { inicio:string; mesFinal:string; meses:string[]; dados:{mes:string;grupo:'RECEITA'|'CUSTO'|'DESPESA';categoria:string;valor:number;vertical:number;horizontal:number|null}[]; detalhes:{mes:string;grupo:'RECEITA'|'CUSTO'|'DESPESA';categoria:string;detalhe:string;valor:number}[]; }
export interface SubcategoriaDespesa { id:number; categoriaId:number; nome:string; }
export interface CategoriaDespesa { id:number; nome:string; receita:boolean; despesa:boolean; subcategorias:SubcategoriaDespesa[]; }
export interface TravaFinanceira { dataTrava:string|null; }
export type CriterioDataDre = 'PAGAMENTO'|'VENCIMENTO';

@Injectable({ providedIn: 'root' })
export class FinanceiroService {
  private readonly http=inject(HttpClient);
  contas():Observable<ContaBancaria[]>{return this.http.get<ContaBancaria[]>('/api/financeiro/contas');}
  criarConta(dados:unknown):Observable<unknown>{return this.http.post('/api/financeiro/contas',dados);}
  atualizarConta(id:number,dados:unknown):Observable<unknown>{return this.http.put(`/api/financeiro/contas/${id}`,dados);}
  categoriasDespesa():Observable<CategoriaDespesa[]>{return this.http.get<CategoriaDespesa[]>('/api/financeiro/categorias-despesa');}
  fornecedoresClientes():Observable<FornecedorCliente[]>{return this.http.get<FornecedorCliente[]>('/api/financeiro/fornecedores-clientes');}
  criarFornecedorCliente(dados:unknown):Observable<FornecedorCliente>{return this.http.post<FornecedorCliente>('/api/financeiro/fornecedores-clientes',dados);}
  atualizarFornecedorCliente(id:number,dados:unknown):Observable<FornecedorCliente>{return this.http.put<FornecedorCliente>(`/api/financeiro/fornecedores-clientes/${id}`,dados);}
  criarCategoriaDespesa(nome:string,subcategoria:string,receita:boolean,despesa:boolean):Observable<CategoriaDespesa>{return this.http.post<CategoriaDespesa>('/api/financeiro/categorias-despesa',{nome,subcategoria,receita,despesa});}
  atualizarCategoriaDespesa(id:number,nome:string,receita:boolean,despesa:boolean):Observable<CategoriaDespesa>{return this.http.put<CategoriaDespesa>(`/api/financeiro/categorias-despesa/${id}`,{nome,receita,despesa});}
  criarSubcategoriaDespesa(categoriaId:number,nome:string):Observable<SubcategoriaDespesa>{return this.http.post<SubcategoriaDespesa>(`/api/financeiro/categorias-despesa/${categoriaId}/subcategorias`,{nome});}
  atualizarSubcategoriaDespesa(id:number,categoriaId:number,nome:string):Observable<SubcategoriaDespesa>{return this.http.put<SubcategoriaDespesa>(`/api/financeiro/subcategorias-despesa/${id}`,{categoriaId,nome});}
  lancamentos(vendaId?: number): Observable<Lancamento[]> {
    return this.http.get<Lancamento[]>('/api/financeiro/lancamentos', { params: vendaId === undefined ? {} : { vendaId } });
  }
  movimentosGadoPorData(dataEmissao: string): Observable<{ dataEmissao: string; movimentos: MovimentoGado[] }> {
    return this.http.get<{ dataEmissao: string; movimentos: MovimentoGado[] }>('/api/financeiro/movimentos-gado', { params: { dataEmissao } });
  }
  extrato(contaBancariaId:number,dataInicio:string,dataFim:string):Observable<ExtratoBancario>{return this.http.get<ExtratoBancario>('/api/financeiro/extrato',{params:{contaBancariaId,dataInicio,dataFim}});}
  dre(dataInicio:string,dataFim:string,criterioData:CriterioDataDre):Observable<Dre>{return this.http.get<Dre>('/api/financeiro/dre',{params:{dataInicio,dataFim,criterioData}});}
  dreAnalise(mesFinal:string,criterioData:CriterioDataDre):Observable<DreAnalise>{return this.http.get<DreAnalise>('/api/financeiro/dre-analise',{params:{mesFinal,criterioData}});}
  demonstrativoVendas(dataInicio:string,dataFim:string,areaId:number|null):Observable<DemonstrativoVendas>{const params:Record<string,string>={dataInicio,dataFim};if(areaId!==null)params['areaId']=String(areaId);return this.http.get<DemonstrativoVendas>('/api/financeiro/demonstrativo-vendas',{params});}
  resultadoInscricoes(dataInicio:string,dataFim:string,precoKg:number|null):Observable<ResultadoInscricoes>{const params:Record<string,string>={dataInicio,dataFim};if(precoKg!==null)params['precoKg']=String(precoKg);return this.http.get<ResultadoInscricoes>('/api/financeiro/resultado-inscricoes',{params});}
  criarLancamento(dados:unknown):Observable<unknown>{return this.http.post('/api/financeiro/lancamentos',dados);}
  atualizarLancamento(id:number,dados:unknown):Observable<unknown>{return this.http.put(`/api/financeiro/lancamentos/${id}`,dados);}
  excluirLancamento(id:number):Observable<void>{return this.http.delete<void>(`/api/financeiro/lancamentos/${id}`);}
  custos():Observable<CustoLocalizacao[]>{return this.http.get<CustoLocalizacao[]>('/api/financeiro/custos-localizacao');}
  fluxoCaixa():Observable<TituloFinanceiro[]>{return this.http.get<TituloFinanceiro[]>('/api/financeiro/fluxo-caixa');}
  trava():Observable<TravaFinanceira>{return this.http.get<TravaFinanceira>('/api/financeiro/trava');}
  salvarTrava(dataTrava:string):Observable<TravaFinanceira>{return this.http.put<TravaFinanceira>('/api/financeiro/trava',{dataTrava});}
  criarTitulo(dados:unknown):Observable<unknown>{return this.http.post('/api/financeiro/fluxo-caixa',dados);}
}
