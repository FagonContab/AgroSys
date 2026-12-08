import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import * as i0 from "@angular/core";
export class PesagemService {
    http = inject(HttpClient);
    listar() { return this.http.get('/api/pesagens'); }
    criar(animalId, dataPesagem, peso) {
        return this.http.post('/api/pesagens', { animalId, dataPesagem, peso });
    }
    excluir(id) { return this.http.delete(`/api/pesagens/${id}`); }
    static ɵfac = function PesagemService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PesagemService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: PesagemService, factory: PesagemService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PesagemService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
//# sourceMappingURL=pesagem.service.js.map