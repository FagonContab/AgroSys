import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import * as i0 from "@angular/core";
export class AnimalService {
    http = inject(HttpClient);
    url = '/api/animais';
    listar(busca = '') {
        return this.http.get(this.url, { params: new HttpParams().set('busca', busca) });
    }
    listarPorArea(areaId) {
        return this.http.get(this.url, { params: new HttpParams().set('areaId', areaId) });
    }
    criar(animal) {
        return this.http.post(this.url, animal);
    }
    criarLote(lote) {
        return this.http.post(`${this.url}/lote`, lote);
    }
    transferir(animalIds, areaDestinoId, pastoDestinoId) {
        return this.http.post(`${this.url}/transferencia`, { animalIds, areaDestinoId, pastoDestinoId });
    }
    atualizar(id, animal) {
        return this.http.put(`${this.url}/${id}`, animal);
    }
    excluir(id) {
        return this.http.delete(`${this.url}/${id}`);
    }
    static ɵfac = function AnimalService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AnimalService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: AnimalService, factory: AnimalService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AnimalService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
//# sourceMappingURL=animal.service.js.map