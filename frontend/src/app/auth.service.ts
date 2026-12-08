import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Sessao { usuario:{id:number;nome:string;login:string}; produtor:{id:number;nome:string}; perfil:'ADMIN'|'USUARIO'; administradorPlataforma?:boolean; }
export interface UsuarioProdutor { id:number;nome:string;login:string;email?:string|null;ativo:boolean;perfil:'ADMIN'|'USUARIO'; }
export interface ProdutorAcesso { id:number;nome:string; }
export interface PerfilUsuario { id:number;nome:string;login:string;email:string|null; }
export interface ClientePlataforma { id:number;nome:string;ativo:boolean;totalUsuarios:number;tipoPessoa:'PF'|'PJ';cpfCnpj:string|null;nomeFantasia:string|null;dataNascimento:string|null;dataAbertura:string|null;inscricaoEstadual:string|null;telefone:string|null;whatsapp:string|null;email:string|null;emailFinanceiro:string|null;responsavelNome:string|null;responsavelCpf:string|null;responsavelTelefone:string|null;responsavelEmail:string|null;cep:string|null;logradouro:string|null;numero:string|null;complemento:string|null;bairro:string|null;cidade:string|null;uf:string|null;diaVencimento:number|null;plano:string|null;valorMensal:number|null;inicioContrato:string|null;fimContrato:string|null;formaPagamento:string|null;observacoes:string|null;motivoInativacao:string|null;inativadoEm:string|null; }

@Injectable({providedIn:'root'})
export class AuthService{
  private readonly http=inject(HttpClient);
  sessao():Observable<Sessao>{return this.http.get<Sessao>('/api/auth/sessao');}
  login(login:string,senha:string,produtorId?:number|null):Observable<Sessao>{return this.http.post<Sessao>('/api/auth/login',{login,senha,produtorId:produtorId||undefined});}
  esqueciSenha(login:string):Observable<{mensagem:string}>{return this.http.post<{mensagem:string}>('/api/auth/esqueci-senha',{login});}
  logout():Observable<void>{return this.http.post<void>('/api/auth/logout',{});}
  usuarios():Observable<UsuarioProdutor[]>{return this.http.get<UsuarioProdutor[]>('/api/produtor/usuarios');}
  criarUsuario(dados:{nome:string;login:string;email:string;senha:string;perfil:'ADMIN'|'USUARIO'}):Observable<unknown>{return this.http.post('/api/produtor/usuarios',dados);}
  atualizarUsuario(id:number,dados:{nome:string;email:string;perfil:'ADMIN'|'USUARIO';ativo:boolean}):Observable<unknown>{return this.http.put(`/api/produtor/usuarios/${id}`,dados);}
  redefinirSenhaUsuario(id:number,novaSenha:string):Observable<{mensagem:string}>{return this.http.put<{mensagem:string}>(`/api/produtor/usuarios/${id}/senha`,{novaSenha});}
  perfil():Observable<PerfilUsuario>{return this.http.get<PerfilUsuario>('/api/auth/perfil');}
  atualizarPerfil(dados:{nome:string;email:string}):Observable<unknown>{return this.http.put('/api/auth/perfil',dados);}
  alterarSenha(senhaAtual:string,novaSenha:string):Observable<{mensagem:string}>{return this.http.put<{mensagem:string}>('/api/auth/perfil/senha',{senhaAtual,novaSenha});}
  clientes():Observable<ClientePlataforma[]>{return this.http.get<ClientePlataforma[]>('/api/plataforma/produtores');}
  usuariosCliente(id:number):Observable<UsuarioProdutor[]>{return this.http.get<UsuarioProdutor[]>(`/api/plataforma/produtores/${id}/usuarios`);}
  criarCliente(dados:object):Observable<unknown>{return this.http.post('/api/plataforma/produtores',dados);}
  atualizarCliente(id:number,dados:object):Observable<unknown>{return this.http.put(`/api/plataforma/produtores/${id}`,dados);}
  atualizarStatusCliente(id:number,ativo:boolean,motivoInativacao:string|null):Observable<unknown>{return this.http.put(`/api/plataforma/produtores/${id}/status`,{ativo,motivoInativacao});}
}
