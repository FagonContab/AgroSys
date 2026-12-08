import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import * as i0 from "@angular/core";
export class LocalizacaoService {
    http = inject(HttpClient);
    listarAreas() { return this.http.get('/api/areas'); }
    listarPastos() { return this.http.get('/api/pastos'); }
    listarCatalogoPastos() { return this.http.get('/api/pastos/catalogo'); }
    criarArea(area) { return this.http.post('/api/areas', area); }
    atualizarArea(id, area) { return this.http.put(`/api/areas/${id}`, area); }
    criarPasto(pasto) { return this.http.post('/api/pastos', pasto); }
    atualizarPasto(id, pasto) { return this.http.put(`/api/pastos/${id}`, pasto); }
    excluirPasto(id) { return this.http.delete(`/api/pastos/${id}`); }
    alterarStatusPasto(id, ativo) { return this.http.patch(`/api/pastos/${id}/status`, { ativo }); }
    static ɵfac = function LocalizacaoService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || LocalizacaoService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: LocalizacaoService, factory: LocalizacaoService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(LocalizacaoService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
//# sourceMappingURL=localizacao.service.js.map