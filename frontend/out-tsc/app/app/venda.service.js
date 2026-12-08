import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import * as i0 from "@angular/core";
export class VendaService {
    http = inject(HttpClient);
    listar() { return this.http.get('/api/vendas'); }
    criar(dados) { return this.http.post('/api/vendas', dados); }
    baixarAnimais(dados) { return this.http.post('/api/vendas/baixa', dados); }
    atualizar(id, dados) { return this.http.put(`/api/vendas/${id}`, dados); }
    static ɵfac = function VendaService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VendaService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: VendaService, factory: VendaService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VendaService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
//# sourceMappingURL=venda.service.js.map