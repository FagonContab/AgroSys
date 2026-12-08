import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import * as i0 from "@angular/core";
export class RelatorioService {
    http = inject(HttpClient);
    aquisicoesVendas() { return this.http.get('/api/relatorios/aquisicoes-vendas'); }
    controleAnimais(dataInicio, dataFim) { return this.http.get('/api/relatorios/controle-animais', { params: new HttpParams().set('dataInicio', dataInicio).set('dataFim', dataFim) }); }
    consolidado(areaId) {
        let params = new HttpParams();
        if (areaId)
            params = params.set('areaId', areaId);
        return this.http.get('/api/relatorios/consolidado-pastos', { params });
    }
    historico(filtro) {
        let params = new HttpParams();
        if (filtro.areaId)
            params = params.set('areaId', filtro.areaId);
        if (filtro.dataInicio)
            params = params.set('dataInicio', filtro.dataInicio);
        if (filtro.dataFim)
            params = params.set('dataFim', filtro.dataFim);
        return this.http.get('/api/relatorios/historico-pastos', { params });
    }
    static ɵfac = function RelatorioService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || RelatorioService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: RelatorioService, factory: RelatorioService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(RelatorioService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
//# sourceMappingURL=relatorio.service.js.map