import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import * as i0 from "@angular/core";
export class AgendaService {
    http = inject(HttpClient);
    listar() { return this.http.get('/api/agenda'); }
    criar(dados) { return this.http.post('/api/agenda', dados); }
    atualizar(id, dados) { return this.http.put(`/api/agenda/${id}`, dados); }
    alterarStatus(id, status) { return this.http.patch(`/api/agenda/${id}/status`, { status }); }
    excluir(id) { return this.http.delete(`/api/agenda/${id}`); }
    static ɵfac = function AgendaService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AgendaService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: AgendaService, factory: AgendaService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AgendaService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
//# sourceMappingURL=agenda.service.js.map