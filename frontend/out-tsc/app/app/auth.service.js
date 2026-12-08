import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import * as i0 from "@angular/core";
export class AuthService {
    http = inject(HttpClient);
    sessao() { return this.http.get('/api/auth/sessao'); }
    login(login, senha, produtorId) { return this.http.post('/api/auth/login', { login, senha, produtorId: produtorId || undefined }); }
    esqueciSenha(login) { return this.http.post('/api/auth/esqueci-senha', { login }); }
    logout() { return this.http.post('/api/auth/logout', {}); }
    usuarios() { return this.http.get('/api/produtor/usuarios'); }
    criarUsuario(dados) { return this.http.post('/api/produtor/usuarios', dados); }
    atualizarUsuario(id, dados) { return this.http.put(`/api/produtor/usuarios/${id}`, dados); }
    redefinirSenhaUsuario(id, novaSenha) { return this.http.put(`/api/produtor/usuarios/${id}/senha`, { novaSenha }); }
    perfil() { return this.http.get('/api/auth/perfil'); }
    atualizarPerfil(dados) { return this.http.put('/api/auth/perfil', dados); }
    alterarSenha(senhaAtual, novaSenha) { return this.http.put('/api/auth/perfil/senha', { senhaAtual, novaSenha }); }
    clientes() { return this.http.get('/api/plataforma/produtores'); }
    usuariosCliente(id) { return this.http.get(`/api/plataforma/produtores/${id}/usuarios`); }
    criarCliente(dados) { return this.http.post('/api/plataforma/produtores', dados); }
    atualizarCliente(id, dados) { return this.http.put(`/api/plataforma/produtores/${id}`, dados); }
    atualizarStatusCliente(id, ativo, motivoInativacao) { return this.http.put(`/api/plataforma/produtores/${id}/status`, { ativo, motivoInativacao }); }
    static ɵfac = function AuthService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AuthService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: AuthService, factory: AuthService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AuthService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
//# sourceMappingURL=auth.service.js.map