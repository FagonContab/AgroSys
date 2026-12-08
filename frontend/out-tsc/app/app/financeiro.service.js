import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import * as i0 from "@angular/core";
export class FinanceiroService {
    http = inject(HttpClient);
    contas() { return this.http.get('/api/financeiro/contas'); }
    criarConta(dados) { return this.http.post('/api/financeiro/contas', dados); }
    atualizarConta(id, dados) { return this.http.put(`/api/financeiro/contas/${id}`, dados); }
    categoriasDespesa() { return this.http.get('/api/financeiro/categorias-despesa'); }
    criarCategoriaDespesa(nome) { return this.http.post('/api/financeiro/categorias-despesa', { nome }); }
    atualizarCategoriaDespesa(id, nome) { return this.http.put(`/api/financeiro/categorias-despesa/${id}`, { nome }); }
    lancamentos() { return this.http.get('/api/financeiro/lancamentos'); }
    extrato(contaBancariaId, dataInicio, dataFim) { return this.http.get('/api/financeiro/extrato', { params: { contaBancariaId, dataInicio, dataFim } }); }
    dre(dataInicio, dataFim, criterioData) { return this.http.get('/api/financeiro/dre', { params: { dataInicio, dataFim, criterioData } }); }
    dreAnalise(mesFinal, criterioData) { return this.http.get('/api/financeiro/dre-analise', { params: { mesFinal, criterioData } }); }
    demonstrativoVendas(dataInicio, dataFim) { return this.http.get('/api/financeiro/demonstrativo-vendas', { params: { dataInicio, dataFim } }); }
    criarLancamento(dados) { return this.http.post('/api/financeiro/lancamentos', dados); }
    atualizarLancamento(id, dados) { return this.http.put(`/api/financeiro/lancamentos/${id}`, dados); }
    excluirLancamento(id) { return this.http.delete(`/api/financeiro/lancamentos/${id}`); }
    custos() { return this.http.get('/api/financeiro/custos-localizacao'); }
    fluxoCaixa() { return this.http.get('/api/financeiro/fluxo-caixa'); }
    trava() { return this.http.get('/api/financeiro/trava'); }
    salvarTrava(dataTrava) { return this.http.put('/api/financeiro/trava', { dataTrava }); }
    criarTitulo(dados) { return this.http.post('/api/financeiro/fluxo-caixa', dados); }
    static ɵfac = function FinanceiroService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || FinanceiroService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: FinanceiroService, factory: FinanceiroService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(FinanceiroService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
//# sourceMappingURL=financeiro.service.js.map