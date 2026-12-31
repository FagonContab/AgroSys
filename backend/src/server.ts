import cors from 'cors';
import crypto from 'node:crypto';
import { promisify } from 'node:util';
import nodemailer from 'nodemailer';
import express, { NextFunction, Request, Response } from 'express';
import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { PoolConnection } from 'mysql2/promise';
import { ZodError } from 'zod';
import { animalSchema, edicaoAnimalRelatorioSchema, loteAnimalSchema, loteAnimalEdicaoSchema, transferenciaAnimaisSchema, AnimalInput } from './animal.schema.js';
import { areaSchema, pastoSchema } from './localizacao.schema.js';
import { pool } from './database.js';
import { consultarControleAnimais, consultarMovimentacaoAnimais } from './movimentacao-animais.js';

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL ?? 'http://localhost:4200',credentials:true }));
app.use(express.json());

const scrypt=promisify(crypto.scrypt);
const hashToken=(token:string)=>crypto.createHash('sha256').update(token).digest('hex');
const lerCookie=(req:Request,nome:string)=>String(req.headers.cookie??'').split(';').map(v=>v.trim()).find(v=>v.startsWith(`${nome}=`))?.slice(nome.length+1)??'';
const atributoCookieSeguro=process.env.NODE_ENV==='production'?'; Secure':'';
const produtorDaSessao=(res:Response)=>Number(res.locals.sessao.produtorId);
const validarReferencias=async(conexao:PoolConnection,produtorId:number,contaId?:number|null,areaId?:number|null,pastoId?:number|null)=>{
  if(contaId){const[linhas]=await conexao.query<RowDataPacket[]>('SELECT id FROM contas_bancarias WHERE id=? AND produtor_id=?',[contaId,produtorId]);if(!linhas.length)throw new Error('CONTA_INEXISTENTE');}
  if(areaId){const[linhas]=await conexao.query<RowDataPacket[]>('SELECT id FROM areas WHERE id=? AND produtor_id=?',[areaId,produtorId]);if(!linhas.length)throw new Error('AREA_INEXISTENTE');}
  if(pastoId){const[linhas]=await conexao.query<RowDataPacket[]>('SELECT id FROM pastos WHERE id=? AND produtor_id=?',[pastoId,produtorId]);if(!linhas.length)throw new Error('PASTO_DESTINO_INEXISTENTE');}
};
const gerarSenha=async(senha:string)=>{const salt=crypto.randomBytes(16).toString('hex'),hash=(await scrypt(senha,salt,64) as Buffer).toString('hex');return`${salt}:${hash}`;};
const conferirSenha=async(senha:string,armazenada:string)=>{const[salt,hash]=armazenada.split(':');if(!salt||!hash)return false;const calculada=await scrypt(senha,salt,64) as Buffer,esperada=Buffer.from(hash,'hex');return calculada.length===esperada.length&&crypto.timingSafeEqual(calculada,esperada);};
const enviarNovaSenha=async(destinatario:string,nome:string,novaSenha:string)=>{
  const porta=Number(process.env.SMTP_PORT??587);
  if(!process.env.SMTP_HOST||!process.env.SMTP_USER||!process.env.SMTP_PASS||!process.env.SMTP_FROM)throw new Error('SMTP_NAO_CONFIGURADO');
  const transporte=nodemailer.createTransport({host:process.env.SMTP_HOST,port:porta,secure:porta===465,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}});
  await transporte.sendMail({from:process.env.SMTP_FROM,to:destinatario,subject:'AgroSys - nova senha de acesso',text:`OlÃ¡, ${nome}.\n\nSua nova senha temporÃ¡ria do AgroSys Ã©: ${novaSenha}\n\nSe vocÃª nÃ£o solicitou esta alteraÃ§Ã£o, contate o administrador.`});
};

app.post('/api/auth/login',async(req,res,next)=>{try{const login=String(req.body.login??'').trim(),senha=String(req.body.senha??''),produtorId=Number(req.body.produtorId)||null;const[usuarios]=await pool.query<RowDataPacket[]>(`SELECT u.id,u.nome,u.login,u.senha_hash,p.id AS produtorId,p.nome AS produtorNome,pu.perfil FROM usuarios u JOIN produtor_usuarios pu ON pu.usuario_id=u.id JOIN produtores p ON p.id=pu.produtor_id LEFT JOIN administradores_plataforma ap ON ap.usuario_id=u.id WHERE u.login=? AND u.ativo=TRUE AND pu.ativo=TRUE AND (p.ativo=TRUE OR ap.usuario_id IS NOT NULL) AND (? IS NULL OR p.id=?) ORDER BY p.nome`,[login,produtorId,produtorId]);const usuario=usuarios[0];if(!usuario||!await conferirSenha(senha,String(usuario.senha_hash)))return res.status(401).json({mensagem:'Login ou senha inválidos'});if(!produtorId&&usuarios.length>1)return res.status(409).json({mensagem:'Selecione o cliente que deseja acessar',requerProdutor:true,produtores:usuarios.map(u=>({id:Number(u.produtorId),nome:u.produtorNome}))});const[admins]=await pool.query<RowDataPacket[]>('SELECT 1 FROM administradores_plataforma WHERE usuario_id=?',[usuario.id]);const token=crypto.randomBytes(32).toString('hex');await pool.execute(`INSERT INTO sessoes(token_hash,usuario_id,produtor_id,expira_em) VALUES(?,?,?,DATE_ADD(NOW(),INTERVAL 12 HOUR))`,[hashToken(token),usuario.id,usuario.produtorId]);res.setHeader('Set-Cookie',`agrosys_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=43200${atributoCookieSeguro}`);res.json({usuario:{id:Number(usuario.id),nome:usuario.nome,login:usuario.login},produtor:{id:Number(usuario.produtorId),nome:usuario.produtorNome},perfil:usuario.perfil,administradorPlataforma:Boolean(admins.length)});}catch(erro){next(erro);}});
app.post('/api/auth/esqueci-senha',async(req,res,next)=>{try{
  const login=String(req.body.login??'').trim();
  if(!login)return res.status(400).json({mensagem:'Informe o login para solicitar uma nova senha'});
  const[usuarios]=await pool.query<RowDataPacket[]>('SELECT id,nome,email FROM usuarios WHERE login=? AND ativo=TRUE LIMIT 1',[login]);const usuario=usuarios[0];
  if(!usuario)return res.json({mensagem:'Se o login estiver cadastrado, a nova senha serÃ¡ enviada ao e-mail vinculado.'});
  if(!usuario.email)return res.status(422).json({mensagem:'Este usuÃ¡rio ainda nÃ£o possui e-mail cadastrado. Solicite ao administrador a atualizaÃ§Ã£o do cadastro.'});
  const novaSenha=`Agro-${crypto.randomBytes(6).toString('base64url')}`;const novoHash=await gerarSenha(novaSenha);
  await enviarNovaSenha(String(usuario.email),String(usuario.nome),novaSenha);
  await pool.execute('UPDATE usuarios SET senha_hash=? WHERE id=?',[novoHash,usuario.id]);
  await pool.execute('DELETE FROM sessoes WHERE usuario_id=?',[usuario.id]);
  res.json({mensagem:'Nova senha enviada ao e-mail cadastrado.'});
}catch(erro){next(erro);}});
app.post('/api/auth/logout',async(req,res,next)=>{try{const token=lerCookie(req,'agrosys_session');if(token)await pool.execute('DELETE FROM sessoes WHERE token_hash=?',[hashToken(token)]);res.setHeader('Set-Cookie',`agrosys_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${atributoCookieSeguro}`);res.status(204).end();}catch(erro){next(erro);}});

app.use('/api',async(req,res,next)=>{if(req.path==='/auth/login'||req.path==='/auth/esqueci-senha'||req.path==='/saude')return next();try{const token=lerCookie(req,'agrosys_session');if(!token)return res.status(401).json({mensagem:'Sessão não autenticada'});const[sessoes]=await pool.query<RowDataPacket[]>(`SELECT s.usuario_id AS usuarioId,s.produtor_id AS produtorId,u.nome AS usuarioNome,u.login,p.nome AS produtorNome,pu.perfil FROM sessoes s JOIN usuarios u ON u.id=s.usuario_id JOIN produtores p ON p.id=s.produtor_id JOIN produtor_usuarios pu ON pu.usuario_id=s.usuario_id AND pu.produtor_id=s.produtor_id LEFT JOIN administradores_plataforma ap ON ap.usuario_id=s.usuario_id WHERE s.token_hash=? AND s.expira_em>NOW() AND u.ativo=TRUE AND pu.ativo=TRUE AND (p.ativo=TRUE OR ap.usuario_id IS NOT NULL)`,[hashToken(token)]);if(!sessoes[0])return res.status(401).json({mensagem:'Sessão expirada'});res.locals.sessao=sessoes[0];next();}catch(erro){next(erro);}});

app.get('/api/auth/sessao',async(_req,res,next)=>{try{const s=res.locals.sessao;const[admins]=await pool.query<RowDataPacket[]>('SELECT 1 FROM administradores_plataforma WHERE usuario_id=?',[s.usuarioId]);res.json({usuario:{id:Number(s.usuarioId),nome:s.usuarioNome,login:s.login},produtor:{id:Number(s.produtorId),nome:s.produtorNome},perfil:s.perfil,administradorPlataforma:Boolean(admins.length)});}catch(erro){next(erro);}});
app.get('/api/auth/perfil',async(_req,res,next)=>{try{const s=res.locals.sessao;const[linhas]=await pool.query<RowDataPacket[]>('SELECT id,nome,login,email FROM usuarios WHERE id=?',[s.usuarioId]);if(!linhas[0])return res.status(404).json({mensagem:'Usuário não encontrado'});res.json(linhas[0]);}catch(erro){next(erro);}});
app.put('/api/auth/perfil',async(req,res,next)=>{try{const s=res.locals.sessao,nome=String(req.body.nome??'').trim(),email=String(req.body.email??'').trim();if(!nome||nome.length>150||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return res.status(400).json({mensagem:'Informe nome e e-mail válidos'});await pool.execute('UPDATE usuarios SET nome=?,email=? WHERE id=?',[nome,email,s.usuarioId]);res.json({id:Number(s.usuarioId),nome,email});}catch(erro){next(erro);}});
app.put('/api/auth/perfil/senha',async(req,res,next)=>{try{const s=res.locals.sessao,senhaAtual=String(req.body.senhaAtual??''),novaSenha=String(req.body.novaSenha??'');if(novaSenha.length<8)return res.status(400).json({mensagem:'A nova senha deve ter pelo menos 8 caracteres'});const[linhas]=await pool.query<RowDataPacket[]>('SELECT senha_hash FROM usuarios WHERE id=?',[s.usuarioId]);if(!linhas[0]||!await conferirSenha(senhaAtual,String(linhas[0].senha_hash)))return res.status(401).json({mensagem:'A senha atual não confere'});await pool.execute('UPDATE usuarios SET senha_hash=? WHERE id=?',[await gerarSenha(novaSenha),s.usuarioId]);await pool.execute('DELETE FROM sessoes WHERE usuario_id=? AND token_hash<>?',[s.usuarioId,hashToken(lerCookie(req,'agrosys_session'))]);res.json({mensagem:'Senha alterada com sucesso'});}catch(erro){next(erro);}});

app.get('/api/produtor/usuarios',async(_req,res,next)=>{try{const s=res.locals.sessao;if(s.perfil!=='ADMIN')return res.status(403).json({mensagem:'Somente o administrador pode gerenciar acessos'});const[linhas]=await pool.query<RowDataPacket[]>(`SELECT u.id,u.nome,u.login,u.email,pu.ativo,pu.perfil FROM produtor_usuarios pu JOIN usuarios u ON u.id=pu.usuario_id WHERE pu.produtor_id=? ORDER BY pu.perfil='ADMIN' DESC,u.nome`,[s.produtorId]);res.json(linhas.map(l=>({...l,id:Number(l.id),ativo:Boolean(l.ativo)})));}catch(erro){next(erro);}});
app.post('/api/produtor/usuarios',async(req,res,next)=>{try{const s=res.locals.sessao;if(s.perfil!=='ADMIN')return res.status(403).json({mensagem:'Somente o administrador pode gerenciar acessos'});const nome=String(req.body.nome??'').trim(),login=String(req.body.login??'').trim(),email=String(req.body.email??'').trim(),senha=String(req.body.senha??''),perfil=req.body.perfil==='ADMIN'?'ADMIN':'USUARIO';if(!nome||!login||!/^\S+@\S+\.\S+$/.test(email)||senha.length<8)return res.status(400).json({mensagem:'Informe nome, login, e-mail válido e uma senha com pelo menos 8 caracteres'});const conexao=await pool.getConnection();try{await conexao.beginTransaction();const[resultado]=await conexao.execute<ResultSetHeader>('INSERT INTO usuarios(nome,login,email,senha_hash) VALUES(?,?,?,?)',[nome,login,email,await gerarSenha(senha)]);await conexao.execute('INSERT INTO produtor_usuarios(produtor_id,usuario_id,perfil,ativo) VALUES(?,?,?,TRUE)',[s.produtorId,resultado.insertId,perfil]);await conexao.commit();res.status(201).json({id:resultado.insertId});}catch(erro){await conexao.rollback();throw erro;}finally{conexao.release();}}catch(erro){next(erro);}});
app.put('/api/produtor/usuarios/:id',async(req,res,next)=>{try{const s=res.locals.sessao,id=Number(req.params.id),nome=String(req.body.nome??'').trim(),email=String(req.body.email??'').trim(),perfil=req.body.perfil==='ADMIN'?'ADMIN':'USUARIO',ativo=Boolean(req.body.ativo);if(s.perfil!=='ADMIN')return res.status(403).json({mensagem:'Somente o administrador pode gerenciar acessos'});if(!Number.isInteger(id)||!nome||!/^\S+@\S+\.\S+$/.test(email))return res.status(400).json({mensagem:'Informe nome, e-mail e perfil válidos'});const conexao=await pool.getConnection();try{await conexao.beginTransaction();const[vinculos]=await conexao.query<RowDataPacket[]>('SELECT perfil,ativo FROM produtor_usuarios WHERE produtor_id=? AND usuario_id=? FOR UPDATE',[s.produtorId,id]);if(!vinculos[0]){await conexao.rollback();return res.status(404).json({mensagem:'Usuário não pertence a este cliente'});}if(vinculos[0].perfil==='ADMIN'&&Boolean(vinculos[0].ativo)&&(!ativo||perfil!=='ADMIN')){const[admins]=await conexao.query<RowDataPacket[]>(`SELECT COUNT(*) total FROM produtor_usuarios WHERE produtor_id=? AND perfil='ADMIN' AND ativo=TRUE`,[s.produtorId]);if(Number(admins[0].total)<=1){await conexao.rollback();return res.status(409).json({mensagem:'O cliente deve possuir pelo menos um administrador ativo'});}}await conexao.execute('UPDATE usuarios SET nome=?,email=? WHERE id=?',[nome,email,id]);await conexao.execute('UPDATE produtor_usuarios SET perfil=?,ativo=? WHERE produtor_id=? AND usuario_id=?',[perfil,ativo,s.produtorId,id]);if(!ativo)await conexao.execute('DELETE FROM sessoes WHERE produtor_id=? AND usuario_id=?',[s.produtorId,id]);await conexao.commit();res.json({id,nome,email,perfil,ativo});}catch(erro){await conexao.rollback();throw erro;}finally{conexao.release();}}catch(erro){next(erro);}});
app.put('/api/produtor/usuarios/:id/senha',async(req,res,next)=>{try{const s=res.locals.sessao,id=Number(req.params.id),novaSenha=String(req.body.novaSenha??'');if(s.perfil!=='ADMIN')return res.status(403).json({mensagem:'Somente o administrador pode redefinir senhas'});if(!Number.isInteger(id)||novaSenha.length<8)return res.status(400).json({mensagem:'A nova senha deve ter pelo menos 8 caracteres'});const[vinculos]=await pool.query<RowDataPacket[]>('SELECT 1 FROM produtor_usuarios WHERE produtor_id=? AND usuario_id=?',[s.produtorId,id]);if(!vinculos.length)return res.status(404).json({mensagem:'Usuário não pertence a este cliente'});await pool.execute('UPDATE usuarios SET senha_hash=? WHERE id=?',[await gerarSenha(novaSenha),id]);await pool.execute('DELETE FROM sessoes WHERE usuario_id=?',[id]);res.json({mensagem:'Senha redefinida com sucesso'});}catch(erro){next(erro);}});

const exigirAdministradorPlataforma=async(res:Response)=>{const[linhas]=await pool.query<RowDataPacket[]>('SELECT usuario_id FROM administradores_plataforma WHERE usuario_id=?',[res.locals.sessao.usuarioId]);return Boolean(linhas.length);};
const lerDadosProdutor=(body:Record<string,unknown>)=>{const texto=(campo:string,max:number)=>String(body[campo]??'').trim().slice(0,max)||null,data=(campo:string)=>/^\d{4}-\d{2}-\d{2}$/.test(String(body[campo]??''))?String(body[campo]):null;const tipoPessoa=body.tipoPessoa==='PJ'?'PJ':'PF',cpfCnpj=String(body.cpfCnpj??'').replace(/\D/g,'');return{nome:String(body.nome??'').trim(),tipoPessoa,cpfCnpj,nomeFantasia:texto('nomeFantasia',150),dataNascimento:tipoPessoa==='PF'?data('dataNascimento'):null,dataAbertura:tipoPessoa==='PJ'?data('dataAbertura'):null,inscricaoEstadual:texto('inscricaoEstadual',30),telefone:texto('telefone',20),whatsapp:texto('whatsapp',20),email:texto('email',150),emailFinanceiro:texto('emailFinanceiro',150),responsavelNome:texto('responsavelNome',150),responsavelCpf:String(body.responsavelCpf??'').replace(/\D/g,'').slice(0,11)||null,responsavelTelefone:texto('responsavelTelefone',20),responsavelEmail:texto('responsavelEmail',150),cep:String(body.cep??'').replace(/\D/g,'').slice(0,8)||null,logradouro:texto('logradouro',180),numero:texto('numero',20),complemento:texto('complemento',100),bairro:texto('bairro',100),cidade:texto('cidade',100),uf:String(body.uf??'').trim().toUpperCase().slice(0,2)||null,diaVencimento:Number(body.diaVencimento)||null,plano:texto('plano',80),valorMensal:body.valorMensal==null||body.valorMensal===''?null:Number(body.valorMensal),inicioContrato:data('inicioContrato'),fimContrato:data('fimContrato'),formaPagamento:texto('formaPagamento',50),observacoes:texto('observacoes',10000),motivoInativacao:texto('motivoInativacao',500)};};
const validarDadosProdutor=(d:ReturnType<typeof lerDadosProdutor>)=>{if(!d.nome||!((d.tipoPessoa==='PF'&&d.cpfCnpj.length===11)||(d.tipoPessoa==='PJ'&&d.cpfCnpj.length===14)))return'Informe o nome e um CPF/CNPJ compatível com o tipo de pessoa';if(d.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))return'Informe um e-mail principal válido';if(d.emailFinanceiro&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.emailFinanceiro))return'Informe um e-mail financeiro válido';if(d.responsavelEmail&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.responsavelEmail))return'Informe um e-mail válido para o responsável';if(d.diaVencimento!==null&&(d.diaVencimento<1||d.diaVencimento>31))return'O dia de vencimento deve estar entre 1 e 31';if(d.valorMensal!==null&&(!Number.isFinite(d.valorMensal)||d.valorMensal<0))return'Informe um valor mensal válido';return null;};
const camposProdutor=`p.id,p.nome,p.tipo_pessoa AS tipoPessoa,p.cpf_cnpj AS cpfCnpj,p.nome_fantasia AS nomeFantasia,DATE_FORMAT(p.data_nascimento,'%Y-%m-%d') AS dataNascimento,DATE_FORMAT(p.data_abertura,'%Y-%m-%d') AS dataAbertura,p.inscricao_estadual AS inscricaoEstadual,p.telefone,p.whatsapp,p.email,p.email_financeiro AS emailFinanceiro,p.responsavel_nome AS responsavelNome,p.responsavel_cpf AS responsavelCpf,p.responsavel_telefone AS responsavelTelefone,p.responsavel_email AS responsavelEmail,p.cep,p.logradouro,p.numero,p.complemento,p.bairro,p.cidade,p.uf,p.dia_vencimento AS diaVencimento,p.plano,CAST(p.valor_mensal AS DOUBLE) AS valorMensal,DATE_FORMAT(p.inicio_contrato,'%Y-%m-%d') AS inicioContrato,DATE_FORMAT(p.fim_contrato,'%Y-%m-%d') AS fimContrato,p.forma_pagamento AS formaPagamento,p.observacoes,p.motivo_inativacao AS motivoInativacao,p.inativado_em AS inativadoEm,p.ativo`;
app.get('/api/plataforma/produtores',async(_req,res,next)=>{try{if(!await exigirAdministradorPlataforma(res))return res.status(403).json({mensagem:'Acesso exclusivo do administrador da plataforma'});const[linhas]=await pool.query<RowDataPacket[]>(`SELECT ${camposProdutor},COUNT(DISTINCT pu.usuario_id) AS totalUsuarios FROM produtores p LEFT JOIN produtor_usuarios pu ON pu.produtor_id=p.id AND pu.ativo=TRUE GROUP BY p.id ORDER BY p.nome`);res.json(linhas.map(l=>({...l,id:Number(l.id),ativo:Boolean(l.ativo),totalUsuarios:Number(l.totalUsuarios),diaVencimento:l.diaVencimento==null?null:Number(l.diaVencimento),valorMensal:l.valorMensal==null?null:Number(l.valorMensal)})));}catch(erro){next(erro);}});
app.get('/api/plataforma/produtores/:id/usuarios',async(req,res,next)=>{try{if(!await exigirAdministradorPlataforma(res))return res.status(403).json({mensagem:'Acesso exclusivo do administrador da plataforma'});const id=Number(req.params.id);if(!Number.isInteger(id))return res.status(400).json({mensagem:'Informe um cliente válido'});const[produtores]=await pool.query<RowDataPacket[]>('SELECT id FROM produtores WHERE id=?',[id]);if(!produtores.length)return res.status(404).json({mensagem:'Cliente não encontrado'});const[linhas]=await pool.query<RowDataPacket[]>(`SELECT u.id,u.nome,u.login,u.email,pu.perfil,pu.ativo FROM produtor_usuarios pu JOIN usuarios u ON u.id=pu.usuario_id WHERE pu.produtor_id=? ORDER BY pu.perfil='ADMIN' DESC,u.nome`,[id]);res.json(linhas.map(l=>({...l,id:Number(l.id),ativo:Boolean(l.ativo)})));}catch(erro){next(erro);}});
app.post('/api/plataforma/produtores',async(req,res,next)=>{try{if(!await exigirAdministradorPlataforma(res))return res.status(403).json({mensagem:'Acesso exclusivo do administrador da plataforma'});const d=lerDadosProdutor(req.body),erroDados=validarDadosProdutor(d),adminNome=String(req.body.adminNome??'').trim(),login=String(req.body.login??'').trim(),adminEmail=String(req.body.adminEmail??req.body.email??'').trim(),senha=String(req.body.senha??'');if(erroDados)return res.status(400).json({mensagem:erroDados});if(!adminNome||!login||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail)||senha.length<8)return res.status(400).json({mensagem:'Informe os dados do administrador e uma senha com ao menos 8 caracteres'});const conexao=await pool.getConnection();try{await conexao.beginTransaction();const[p]=await conexao.execute<ResultSetHeader>(`INSERT INTO produtores(nome,tipo_pessoa,cpf_cnpj,nome_fantasia,data_nascimento,data_abertura,inscricao_estadual,telefone,whatsapp,email,email_financeiro,responsavel_nome,responsavel_cpf,responsavel_telefone,responsavel_email,cep,logradouro,numero,complemento,bairro,cidade,uf,dia_vencimento,plano,valor_mensal,inicio_contrato,fim_contrato,forma_pagamento,observacoes,ativo) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,TRUE)`,[d.nome,d.tipoPessoa,d.cpfCnpj,d.nomeFantasia,d.dataNascimento,d.dataAbertura,d.inscricaoEstadual,d.telefone,d.whatsapp,d.email,d.emailFinanceiro,d.responsavelNome,d.responsavelCpf,d.responsavelTelefone,d.responsavelEmail,d.cep,d.logradouro,d.numero,d.complemento,d.bairro,d.cidade,d.uf,d.diaVencimento,d.plano,d.valorMensal,d.inicioContrato,d.fimContrato,d.formaPagamento,d.observacoes]);const[u]=await conexao.execute<ResultSetHeader>('INSERT INTO usuarios(nome,login,email,senha_hash,ativo) VALUES(?,?,?,?,TRUE)',[adminNome,login,adminEmail,await gerarSenha(senha)]);await conexao.execute(`INSERT INTO produtor_usuarios(produtor_id,usuario_id,perfil,ativo) VALUES(?,?,'ADMIN',TRUE)`,[p.insertId,u.insertId]);await conexao.commit();res.status(201).json({id:p.insertId,nome:d.nome,administradorId:u.insertId});}catch(erro){await conexao.rollback();throw erro;}finally{conexao.release();}}catch(erro){next(erro);}});

app.put('/api/plataforma/produtores/:id/status',async(req,res,next)=>{try{if(!await exigirAdministradorPlataforma(res))return res.status(403).json({mensagem:'Acesso exclusivo do administrador da plataforma'});const id=Number(req.params.id),ativo=Boolean(req.body.ativo),motivo=String(req.body.motivoInativacao??'').trim()||null;if(!Number.isInteger(id)||(!ativo&&!motivo))return res.status(400).json({mensagem:!ativo?'Informe o motivo da desativação':'Informe um cliente válido'});const[resultado]=await pool.execute<ResultSetHeader>('UPDATE produtores SET ativo=?,motivo_inativacao=?,inativado_em=IF(?=FALSE,NOW(),NULL) WHERE id=?',[ativo,ativo?null:motivo,ativo,id]);if(!resultado.affectedRows)return res.status(404).json({mensagem:'Cliente não encontrado'});if(!ativo)await pool.execute('DELETE s FROM sessoes s LEFT JOIN administradores_plataforma ap ON ap.usuario_id=s.usuario_id WHERE s.produtor_id=? AND ap.usuario_id IS NULL',[id]);res.json({id,ativo,motivoInativacao:ativo?null:motivo});}catch(erro){next(erro);}});

app.put('/api/plataforma/produtores/:id',async(req,res,next)=>{try{if(!await exigirAdministradorPlataforma(res))return res.status(403).json({mensagem:'Acesso exclusivo do administrador da plataforma'});const id=Number(req.params.id),d=lerDadosProdutor(req.body),ativo=Boolean(req.body.ativo),erroDados=validarDadosProdutor(d);if(!Number.isInteger(id)||erroDados)return res.status(400).json({mensagem:erroDados??'Informe um cliente válido'});const[resultado]=await pool.execute<ResultSetHeader>(`UPDATE produtores SET nome=?,tipo_pessoa=?,cpf_cnpj=?,nome_fantasia=?,data_nascimento=?,data_abertura=?,inscricao_estadual=?,telefone=?,whatsapp=?,email=?,email_financeiro=?,responsavel_nome=?,responsavel_cpf=?,responsavel_telefone=?,responsavel_email=?,cep=?,logradouro=?,numero=?,complemento=?,bairro=?,cidade=?,uf=?,dia_vencimento=?,plano=?,valor_mensal=?,inicio_contrato=?,fim_contrato=?,forma_pagamento=?,observacoes=?,motivo_inativacao=?,inativado_em=IF(?=FALSE,COALESCE(inativado_em,NOW()),NULL),ativo=? WHERE id=?`,[d.nome,d.tipoPessoa,d.cpfCnpj,d.nomeFantasia,d.dataNascimento,d.dataAbertura,d.inscricaoEstadual,d.telefone,d.whatsapp,d.email,d.emailFinanceiro,d.responsavelNome,d.responsavelCpf,d.responsavelTelefone,d.responsavelEmail,d.cep,d.logradouro,d.numero,d.complemento,d.bairro,d.cidade,d.uf,d.diaVencimento,d.plano,d.valorMensal,d.inicioContrato,d.fimContrato,d.formaPagamento,d.observacoes,d.motivoInativacao,ativo,ativo,id]);if(!resultado.affectedRows)return res.status(404).json({mensagem:'Cliente não encontrado'});if(!ativo)await pool.execute('DELETE s FROM sessoes s LEFT JOIN administradores_plataforma ap ON ap.usuario_id=s.usuario_id WHERE s.produtor_id=? AND ap.usuario_id IS NULL',[id]);res.json({id,nome:d.nome,ativo});}catch(erro){next(erro);}});

const campos = `a.id, a.brinco, a.nome, a.especie, a.raca, a.sexo, a.origem,
  DATE_FORMAT(data_nascimento, '%Y-%m-%d') AS dataNascimento,
  DATE_FORMAT(data_compra, '%Y-%m-%d') AS dataCompra,
  CAST(a.valor_compra AS DOUBLE) AS valorCompra, a.fornecedor, a.numero_nota_fiscal AS numeroNotaFiscal,
  CAST(a.peso AS DOUBLE) AS peso, a.status, a.observacoes, a.pasto_id AS pastoId,
  p.nome AS pastoNome, ar.id AS areaId, ar.nome AS areaNome, ar.inscricao,
  a.criado_em AS criadoEm, a.atualizado_em AS atualizadoEm`;

const joins = `FROM animais a
  LEFT JOIN pastos p ON p.id = a.pasto_id
  LEFT JOIN areas ar ON ar.id = a.area_id`;

app.get('/api/saude', async (_req, res, next) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok' });
  } catch (erro) { next(erro); }
});

app.get('/api/agenda', async (_req, res, next) => {
  try {
    const [linhas] = await pool.query<RowDataPacket[]>(`SELECT id,titulo,descricao,
      DATE_FORMAT(data_evento,'%Y-%m-%dT%H:%i') AS dataEvento,prioridade,recorrencia,
      antecedencia_minutos AS antecedenciaMinutos,status
      FROM eventos_agenda WHERE produtor_id=? ORDER BY status='CONCLUIDO',data_evento,id`,[produtorDaSessao(res)]);
    res.json(linhas.map((linha) => ({ ...linha, id: Number(linha.id), antecedenciaMinutos: Number(linha.antecedenciaMinutos) })));
  } catch (erro) { next(erro); }
});

app.post('/api/agenda', async (req, res, next) => {
  try {
    const { titulo, descricao, dataEvento, prioridade, recorrencia, antecedenciaMinutos } = req.body;
    if (!String(titulo ?? '').trim() || !dataEvento || !['BAIXA','MEDIA','ALTA'].includes(prioridade) || !['NENHUMA','DIARIA','SEMANAL','MENSAL','ANUAL'].includes(recorrencia) || !Number.isInteger(Number(antecedenciaMinutos)) || Number(antecedenciaMinutos) < 0) return res.status(400).json({ mensagem: 'Título, data, prioridade, recorrência e antecedência são obrigatórios' });
    const [resultado] = await pool.execute<ResultSetHeader>(`INSERT INTO eventos_agenda
      (produtor_id,titulo,descricao,data_evento,prioridade,recorrencia,antecedencia_minutos) VALUES (?,?,?,?,?,?,?)`,
      [produtorDaSessao(res),String(titulo).trim(),String(descricao??'').trim()||null,dataEvento,prioridade,recorrencia,Number(antecedenciaMinutos)]);
    res.status(201).json({ id: resultado.insertId });
  } catch (erro) { next(erro); }
});

app.put('/api/agenda/:id', async (req, res, next) => {
  try {
    const { titulo, descricao, dataEvento, prioridade, recorrencia, antecedenciaMinutos } = req.body;
    if (!String(titulo ?? '').trim() || !dataEvento || !['BAIXA','MEDIA','ALTA'].includes(prioridade) || !['NENHUMA','DIARIA','SEMANAL','MENSAL','ANUAL'].includes(recorrencia) || !Number.isInteger(Number(antecedenciaMinutos)) || Number(antecedenciaMinutos) < 0) return res.status(400).json({ mensagem: 'Título, data, prioridade, recorrência e antecedência são obrigatórios' });
    const [resultado] = await pool.execute<ResultSetHeader>(`UPDATE eventos_agenda
      SET titulo=?,descricao=?,data_evento=?,prioridade=?,recorrencia=?,antecedencia_minutos=?
      WHERE id=? AND produtor_id=?`,
      [String(titulo).trim(),String(descricao??'').trim()||null,dataEvento,prioridade,recorrencia,Number(antecedenciaMinutos),req.params.id,produtorDaSessao(res)]);
    if (!resultado.affectedRows) return res.status(404).json({ mensagem: 'Evento não encontrado' });
    res.json({ id:Number(req.params.id) });
  } catch (erro) { next(erro); }
});

app.patch('/api/agenda/:id/status', async (req, res, next) => {
  try {
    const status = req.body.status;
    if (!['PENDENTE','CONCLUIDO'].includes(status)) return res.status(400).json({ mensagem: 'Status inválido' });
    const [resultado] = await pool.execute<ResultSetHeader>('UPDATE eventos_agenda SET status=? WHERE id=? AND produtor_id=?',[status,req.params.id,produtorDaSessao(res)]);
    if (!resultado.affectedRows) return res.status(404).json({ mensagem: 'Evento não encontrado' });
    res.json({ id:Number(req.params.id),status });
  } catch (erro) { next(erro); }
});

app.delete('/api/agenda/:id', async (req, res, next) => {
  try { const [resultado]=await pool.execute<ResultSetHeader>('DELETE FROM eventos_agenda WHERE id=? AND produtor_id=?',[req.params.id,produtorDaSessao(res)]);if(!resultado.affectedRows)return res.status(404).json({mensagem:'Evento não encontrado'});res.status(204).send(); }
  catch (erro) { next(erro); }
});

app.get('/api/pesagens', async (_req, res, next) => {
  try {
    const [linhas]=await pool.query<RowDataPacket[]>(`SELECT pe.id,pe.animal_id AS animalId,
      DATE_FORMAT(pe.data_pesagem,'%Y-%m-%d') AS dataPesagem,CAST(pe.peso AS DOUBLE) AS peso,
      a.brinco,a.nome AS animalNome,a.area_id AS areaId,ar.nome AS areaNome,ar.inscricao,
      a.numero_nota_fiscal AS numeroNotaFiscal
      FROM pesagens_animais pe JOIN animais a ON a.id=pe.animal_id
      LEFT JOIN areas ar ON ar.id=a.area_id
      WHERE pe.produtor_id=? AND a.produtor_id=? ORDER BY pe.data_pesagem DESC,pe.id DESC`,
      [produtorDaSessao(res),produtorDaSessao(res)]);
    res.json(linhas.map(l=>({...l,id:Number(l.id),animalId:Number(l.animalId),areaId:l.areaId==null?null:Number(l.areaId),peso:Number(l.peso)})));
  } catch (erro) { next(erro); }
});

app.post('/api/pesagens', async (req, res, next) => {
  const produtorId=produtorDaSessao(res),animalId=Number(req.body.animalId),dataPesagem=String(req.body.dataPesagem??''),peso=Number(req.body.peso);
  if(!Number.isInteger(animalId)||!/^\d{4}-\d{2}-\d{2}$/.test(dataPesagem)||!Number.isFinite(peso)||peso<=0||peso>99999999.99)return res.status(400).json({mensagem:'Informe o animal, a data da pesagem e um peso válido maior que zero'});
  const conexao=await pool.getConnection();
  try {
    await conexao.beginTransaction();
    const[animais]=await conexao.query<RowDataPacket[]>('SELECT id FROM animais WHERE id=? AND produtor_id=?',[animalId,produtorId]);
    if(!animais.length){await conexao.rollback();return res.status(404).json({mensagem:'Animal não encontrado para este produtor'});}
    const[resultado]=await conexao.execute<ResultSetHeader>('INSERT INTO pesagens_animais(produtor_id,animal_id,data_pesagem,peso) VALUES(?,?,?,?)',[produtorId,animalId,dataPesagem,peso]);
    await conexao.execute(`UPDATE animais a SET a.peso=(SELECT pe.peso FROM pesagens_animais pe WHERE pe.animal_id=a.id ORDER BY pe.data_pesagem DESC,pe.id DESC LIMIT 1) WHERE a.id=? AND a.produtor_id=?`,[animalId,produtorId]);
    await conexao.commit();
    res.status(201).json({id:resultado.insertId});
  } catch (erro) { await conexao.rollback();next(erro); } finally { conexao.release(); }
});

app.delete('/api/pesagens/:id', async (req, res, next) => {
  const produtorId=produtorDaSessao(res),id=Number(req.params.id),conexao=await pool.getConnection();
  try {
    await conexao.beginTransaction();
    const[linhas]=await conexao.query<RowDataPacket[]>('SELECT animal_id AS animalId FROM pesagens_animais WHERE id=? AND produtor_id=?',[id,produtorId]);
    if(!linhas.length){await conexao.rollback();return res.status(404).json({mensagem:'Pesagem não encontrada'});}
    const animalId=Number(linhas[0].animalId);
    await conexao.execute('DELETE FROM pesagens_animais WHERE id=? AND produtor_id=?',[id,produtorId]);
    await conexao.execute(`UPDATE animais a SET a.peso=(SELECT pe.peso FROM pesagens_animais pe WHERE pe.animal_id=a.id ORDER BY pe.data_pesagem DESC,pe.id DESC LIMIT 1) WHERE a.id=? AND a.produtor_id=?`,[animalId,produtorId]);
    await conexao.commit();res.status(204).send();
  } catch (erro) { await conexao.rollback();next(erro); } finally { conexao.release(); }
});

app.get('/api/animais', async (req, res, next) => {
  try {
    const busca = String(req.query.busca ?? '').trim();
    const areaId = Number(req.query.areaId) || null;
    const dataInicio = String(req.query.dataInicio ?? '').trim() || null;
    const dataFim = String(req.query.dataFim ?? '').trim() || null;
    if ((dataInicio && !/^\d{4}-\d{2}-\d{2}$/.test(dataInicio)) || (dataFim && !/^\d{4}-\d{2}-\d{2}$/.test(dataFim)) || (dataInicio && dataFim && dataInicio > dataFim)) {
      return res.status(400).json({ mensagem: 'Informe um período de aquisição válido.' });
    }
    const termo = `%${busca}%`;
    const [linhas] = await pool.query<RowDataPacket[]>(
      `SELECT ${campos} ${joins}
       WHERE a.produtor_id=? AND (? IS NULL OR ar.id = ?) AND
       (? IS NULL OR a.data_compra >= ?) AND (? IS NULL OR a.data_compra <= ?) AND
       (? = '' OR a.brinco LIKE ? OR a.nome LIKE ? OR a.raca LIKE ? OR p.nome LIKE ? OR ar.nome LIKE ?
         OR a.fornecedor LIKE ? OR a.numero_nota_fiscal LIKE ?)
       ORDER BY a.data_compra IS NULL ASC, a.data_compra DESC, a.id DESC`,
      [produtorDaSessao(res),areaId,areaId,dataInicio,dataInicio,dataFim,dataFim,busca,termo,termo,termo,termo,termo,termo,termo]
    );
    res.json(linhas);
  } catch (erro) { next(erro); }
});

app.get('/api/animais/entradas', async (req, res, next) => {
  try {
    const notaFiscal = String(req.query.notaFiscal ?? '').trim();
    const inicio = String(req.query.inicio ?? '').trim() || null;
    const fim = String(req.query.fim ?? '').trim() || null;
    const dataValida = (data: string) => /^\d{4}-\d{2}-\d{2}$/.test(data) &&
      Number.isFinite(Date.parse(data)) && new Date(data).toISOString().slice(0, 10) === data;
    if ((inicio && !dataValida(inicio)) || (fim && !dataValida(fim)) || (inicio && fim && inicio > fim)) {
      return res.status(400).json({ mensagem: 'Informe um período de aquisição válido.' });
    }

    const [notas] = await pool.execute<RowDataPacket[]>(`
      WITH entradas AS (
        SELECT a.id, a.brinco, a.data_compra, a.valor_compra, ar.inscricao,
          TRIM(a.numero_nota_fiscal) AS nota,
          NULLIF(TRIM(a.fornecedor), '') AS fornecedor,
          CASE WHEN NULLIF(TRIM(a.fornecedor), '') IS NULL OR a.data_compra IS NULL
            THEN IF(aq.id IS NULL, CONCAT('animal-', a.id), CONCAT('aquisicao-', aq.id))
          END AS referencia
        FROM animais a
        LEFT JOIN aquisicoes_animais aq ON aq.id = a.aquisicao_id AND aq.produtor_id = a.produtor_id
        LEFT JOIN areas ar ON ar.id = COALESCE(aq.area_id, a.area_id) AND ar.produtor_id = a.produtor_id
        WHERE a.produtor_id = ? AND a.origem = 'COMPRA' AND TRIM(a.numero_nota_fiscal) <> ''
          AND (? IS NULL OR a.data_compra >= ?) AND (? IS NULL OR a.data_compra <= ?)
          AND LOCATE(?, TRIM(a.numero_nota_fiscal)) > 0
      )
      SELECT MIN(id) AS id, DATE_FORMAT(data_compra, '%Y-%m-%d') AS dataCompra,
        nota AS numeroNotaFiscal, fornecedor, GROUP_CONCAT(DISTINCT inscricao ORDER BY inscricao SEPARATOR ', ') AS inscricoes,
        COUNT(*) AS quantidade, MIN(brinco) AS brinco,
        CASE WHEN COUNT(valor_compra) = COUNT(*) THEN SUM(valor_compra) END AS valorRegistrado
      FROM entradas
      GROUP BY data_compra, nota, fornecedor, referencia
      ORDER BY data_compra DESC, id DESC`,
    [produtorDaSessao(res), inicio, inicio, fim, fim, notaFiscal]);

    res.json(notas.map(nota => ({
      ...nota,
      quantidade: Number(nota.quantidade),
      valorRegistrado: nota.valorRegistrado === null ? null : Number(nota.valorRegistrado)
    })));
  } catch (erro) { next(erro); }
});

app.get('/api/animais/:id', async (req, res, next) => {
  try {
    const [linhas] = await pool.query<RowDataPacket[]>(
      `SELECT ${campos} ${joins} WHERE a.id = ? AND a.produtor_id=?`, [req.params.id,produtorDaSessao(res)]
    );
    if (!linhas[0]) return res.status(404).json({ mensagem: 'Animal não encontrado' });
    res.json(linhas[0]);
  } catch (erro) { next(erro); }
});

const valores = (animal: AnimalInput, brinco=animal.brinco) => [
  brinco, animal.nome, animal.especie, animal.raca, animal.sexo,
  animal.origem, animal.dataNascimento, animal.origem==='COMPRA'?animal.dataCompra:null,
  animal.origem==='COMPRA'?(animal.valorCompra ?? null):null, animal.origem==='COMPRA'?animal.fornecedor:null,
  animal.origem==='COMPRA'?animal.numeroNotaFiscal:null, animal.peso ?? null, animal.status, animal.pastoId ?? null, animal.areaId, animal.observacoes
];

const avancarLetraBrinco=(brinco:string)=>{const correspondencia=brinco.match(/^(.*?)([A-Z])$/i);if(!correspondencia)return`${brinco}A`;const codigo=correspondencia[2].toUpperCase().charCodeAt(0);return codigo<90?`${correspondencia[1]}${String.fromCharCode(codigo+1)}`:`${brinco}A`;};
const obterBrincoDisponivel=async(conexao:PoolConnection,brincoOriginal:string,produtorId:number)=>{let brinco=brincoOriginal;for(let tentativa=0;tentativa<100;tentativa++){const[existentes]=await conexao.query<RowDataPacket[]>('SELECT id FROM animais WHERE brinco=? AND produtor_id=? LIMIT 1',[brinco,produtorId]);if(!existentes.length)return brinco;brinco=avancarLetraBrinco(brinco);}throw new Error('BRINCO_SEM_VARIACAO');};

async function criarAquisicao(
  conexao: PoolConnection, produtorId: number,
  compra: Pick<AnimalInput, 'areaId' | 'dataCompra' | 'numeroNotaFiscal' | 'fornecedor'>,
  referencia: string, quantidade: number
): Promise<number> {
  const [resultado] = await conexao.execute<ResultSetHeader>(`INSERT INTO aquisicoes_animais
    (produtor_id, area_id, data_compra, numero_nota_fiscal, fornecedor, referencia, quantidade)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [produtorId, compra.areaId, compra.dataCompra, compra.numeroNotaFiscal ?? null, compra.fornecedor ?? null, referencia, quantidade]);
  return resultado.insertId;
}

async function atualizarAquisicaoCompleta(
  conexao: PoolConnection, produtorId: number, aquisicaoId: number,
  compra: Pick<AnimalInput, 'dataCompra' | 'numeroNotaFiscal' | 'fornecedor'>,
  referencia: string, quantidade: number
) {
  await conexao.execute(`UPDATE aquisicoes_animais SET data_compra=?, numero_nota_fiscal=?, fornecedor=?, referencia=?
    WHERE id=? AND produtor_id=? AND quantidade=?`,
    [compra.dataCompra, compra.numeroNotaFiscal ?? null, compra.fornecedor ?? null, referencia, aquisicaoId, produtorId, quantidade]);
}

app.post('/api/animais', async (req, res, next) => {
  try {
    const animal = animalSchema.parse(req.body);
    const produtorId=produtorDaSessao(res);
    if(animal.origem==='COMPRA')await validarDataTrava(produtorId,animal.dataCompra);
    if (animal.origem==='COMPRA' && (!animal.valorCompra || !animal.dataVencimentoCompra || !animal.contaPagamentoId || !animal.fornecedor)) {
      return res.status(400).json({ mensagem: 'Data da compra, fornecedor, valor, vencimento e conta bancária são obrigatórios quando a origem for Compra' });
    }
    const conexao = await pool.getConnection();
    let resultado: ResultSetHeader;
    let brinco = animal.brinco;
    try {
      await conexao.beginTransaction();
      await validarReferencias(conexao,produtorId,animal.contaPagamentoId,animal.areaId,animal.pastoId);
      const[vinculos]=await conexao.query<RowDataPacket[]>('SELECT 1 FROM areas_pastos ap JOIN areas ar ON ar.id=ap.area_id JOIN pastos p ON p.id=ap.pasto_id WHERE ap.area_id=? AND ap.pasto_id=? AND ar.produtor_id=? AND p.produtor_id=? AND p.ativo=TRUE',[animal.areaId,animal.pastoId,produtorId,produtorId]);
      if(!vinculos.length)throw new Error('PASTO_DESTINO_INEXISTENTE');
      brinco=await obterBrincoDisponivel(conexao,animal.brinco,produtorId);
      const aquisicaoId = animal.origem === 'COMPRA' ? await criarAquisicao(conexao, produtorId, animal, brinco, 1) : null;
      [resultado] = await conexao.execute<ResultSetHeader>(`INSERT INTO animais
        (produtor_id,brinco, nome, especie, raca, sexo, origem, data_nascimento, data_compra, valor_compra, fornecedor, numero_nota_fiscal, peso, status, pasto_id, area_id, observacoes,aquisicao_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [produtorId,...valores(animal,brinco),aquisicaoId]);
      if (animal.pastoId) await conexao.execute(`INSERT INTO historico_pastos
        (animal_id, pasto_destino_id, area_destino_id, observacao) VALUES (?, ?, ?, 'Entrada inicial no pasto')`, [resultado.insertId, animal.pastoId, animal.areaId]);
      if(animal.origem==='COMPRA')await conexao.execute(`INSERT INTO lancamentos_financeiros
        (produtor_id,conta_bancaria_id, animal_id, area_id, pasto_id, tipo, categoria, descricao, fornecedor_cliente, valor, data_vencimento, data_efetivacao, data_lancamento)
        VALUES (?, ?, ?, ?, ?, 'COMPRA_GADO', 'Aquisição de animais', ?, ?, ?, ?, NULL, COALESCE(?, CURRENT_DATE))`,
        [produtorId,animal.contaPagamentoId!, resultado.insertId, animal.areaId, animal.pastoId, `Aquisição do animal ${brinco} - 1 animal`,
          animal.fornecedor!, animal.valorCompra!, animal.dataVencimentoCompra!, animal.dataCompra!]);
      await conexao.commit();
    } catch (erro) { await conexao.rollback(); throw erro; } finally { conexao.release(); }
    res.status(201).json({ id: resultado.insertId, ...animal, brinco });
  } catch (erro) { next(erro); }
});

app.post('/api/animais/lote', async (req, res, next) => {
  try {
    const notaCompleta = Array.isArray(req.body);
    const entradas: unknown[] = notaCompleta ? req.body : [req.body];
    const lotes: ReturnType<typeof loteAnimalSchema.parse>[] = [];
    for (const [indice, entrada] of entradas.entries()) {
      const validacao = loteAnimalSchema.safeParse(entrada);
      if (!validacao.success) {
        if (!notaCompleta) throw validacao.error;
        return res.status(400).json({ mensagem: `Revise o item ${indice + 1} da nota`, erros: validacao.error.flatten().fieldErrors });
      }
      lotes.push(validacao.data);
    }
    const nota = lotes[0];
    if (!nota) return res.status(400).json({ mensagem: 'Informe ao menos um item da nota.' });
    if (notaCompleta) {
      const campos = ['numeroNotaFiscal', 'fornecedor', 'areaId', 'dataCompra', 'financeiroPendente',
        'dataVencimentoCompra', 'contaPagamentoId', 'valorTotalNota'] as const;
      if (lotes.some((lote) => campos.some((campo) => lote[campo] !== nota[campo]))) {
        return res.status(400).json({ mensagem: 'Use os mesmos dados gerais para todos os itens da nota.' });
      }
      const somaCentavos = lotes.reduce((total, lote) => total + Math.round((lote.valorCompra ?? 0) * 100), 0);
      if (somaCentavos !== Math.round((nota.valorTotalNota ?? 0) * 100)) {
        return res.status(400).json({ mensagem: 'A soma dos itens deve ser igual ao total da nota.' });
      }
    }
    const produtorId=produtorDaSessao(res);
    await validarDataTrava(produtorId,nota.dataCompra);
    const conexao = await pool.getConnection();
    const ids: number[] = [];
    let prefixoBrinco = nota.prefixoBrinco;
    try {
      await conexao.beginTransaction();
      if (notaCompleta && nota.numeroNotaFiscal && nota.fornecedor) {
        const [existentes] = await conexao.query<RowDataPacket[]>(
          'SELECT id FROM animais WHERE produtor_id=? AND numero_nota_fiscal=? AND fornecedor=? LIMIT 1 FOR UPDATE',
          [produtorId, nota.numeroNotaFiscal, nota.fornecedor]
        );
        if (existentes.length) throw new Error('NOTA_FISCAL_DUPLICADA');
      }
      const quantidadeAquisicao = lotes.reduce((total, lote) => total + lote.quantidade, 0);
      let aquisicaoId: number | null = null;
      for (const lote of lotes) {
        prefixoBrinco = lote.prefixoBrinco;
        await validarReferencias(conexao,produtorId,lote.contaPagamentoId??lote.contaBancariaId,lote.areaId,lote.pastoId);
        const[vinculos]=await conexao.query<RowDataPacket[]>('SELECT 1 FROM areas_pastos ap JOIN areas ar ON ar.id=ap.area_id JOIN pastos p ON p.id=ap.pasto_id WHERE ap.area_id=? AND ap.pasto_id=? AND ar.produtor_id=? AND p.produtor_id=? AND p.ativo=TRUE',[lote.areaId,lote.pastoId,produtorId,produtorId]);
        if(!vinculos.length)throw new Error('PASTO_DESTINO_INEXISTENTE');
        if (!notaCompleta && lote.numeroNotaFiscal && lote.fornecedor) {
          const [notasExistentes] = await conexao.query<RowDataPacket[]>(
            `SELECT id FROM animais WHERE produtor_id=? AND numero_nota_fiscal = ? AND fornecedor = ? AND brinco LIKE ? LIMIT 1 FOR UPDATE`,
            [produtorId,lote.numeroNotaFiscal, lote.fornecedor, `${lote.prefixoBrinco}-%`]
          );
          if (notasExistentes.length) throw new Error('NOTA_FISCAL_DUPLICADA');
        }
        const largura = Math.max(3, String(lote.numeroInicial + lote.quantidade - 1).length);
        const valorCompraUnitario = lote.valorCompra ? Number((lote.valorCompra / lote.quantidade).toFixed(2)) : null;
        for(let tentativa=0;tentativa<100;tentativa++){const[existentes]=await conexao.query<RowDataPacket[]>('SELECT id FROM animais WHERE produtor_id=? AND brinco LIKE ? LIMIT 1',[produtorId,`${prefixoBrinco}-%`]);if(!existentes.length)break;prefixoBrinco=avancarLetraBrinco(prefixoBrinco);}
        aquisicaoId ??= await criarAquisicao(conexao, produtorId, nota, prefixoBrinco, quantidadeAquisicao);
        for (let indice = 0; indice < lote.quantidade; indice++) {
          const numero = String(lote.numeroInicial + indice).padStart(largura, '0');
          const brinco = await obterBrincoDisponivel(conexao,`${prefixoBrinco}-${numero}`,produtorId);
          const [resultado] = await conexao.execute<ResultSetHeader>(
            `INSERT INTO animais (produtor_id,brinco, nome, especie, raca, sexo, data_nascimento, data_compra,
              valor_compra, fornecedor, numero_nota_fiscal, peso, status, pasto_id, area_id, observacoes, aquisicao_id)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [produtorId,brinco, lote.nome, lote.especie, lote.raca, lote.sexo, lote.dataNascimento, lote.dataCompra,
              valorCompraUnitario, lote.fornecedor, lote.numeroNotaFiscal, lote.pesoMedio,
              lote.status, lote.pastoId ?? null, lote.areaId, lote.observacoes, aquisicaoId]
          );
          ids.push(resultado.insertId);
          if (lote.pastoId) await conexao.execute(
            `INSERT INTO historico_pastos (animal_id, pasto_destino_id, area_destino_id, observacao)
             VALUES (?, ?, ?, 'Entrada por aquisição em lote')`, [resultado.insertId, lote.pastoId, lote.areaId]
          );
          if (lote.status === 'VENDIDO') {
            if (!lote.valorVenda || !lote.contaBancariaId) throw new Error('VENDA_SEM_DADOS_FINANCEIROS');
            await conexao.execute(`INSERT INTO lancamentos_financeiros
              (produtor_id,conta_bancaria_id, animal_id, area_id, pasto_id, tipo, categoria, descricao, valor, data_vencimento, data_efetivacao, data_lancamento)
              VALUES (?, ?, ?, ?, ?, 'ENTRADA', 'VENDA_GADO', ?, ?, CURRENT_DATE, CURRENT_DATE, CURRENT_DATE)`,
              [produtorId,lote.contaBancariaId, resultado.insertId, lote.areaId, lote.pastoId, `Venda do animal ${brinco}`, lote.valorVenda]
            );
          }
        }
      }
      const pastoCompra = lotes.every((lote) => lote.pastoId === nota.pastoId) ? nota.pastoId : null;
      const descricaoCompra = notaCompleta
        ? `Aquisição em lote - NF ${nota.numeroNotaFiscal || 'sem número'} - ${ids.length} animais`
        : `Aquisição em lote - ${prefixoBrinco} - ${nota.quantidade} ${nota.quantidade === 1 ? 'animal' : 'animais'}`;
      if (!nota.financeiroPendente) await conexao.execute(`INSERT INTO lancamentos_financeiros
        (produtor_id,conta_bancaria_id, area_id, pasto_id, tipo, categoria, descricao, fornecedor_cliente, valor, data_vencimento, data_efetivacao, data_lancamento)
        VALUES (?, ?, ?, ?, 'COMPRA_GADO', 'Aquisição de animais', ?, ?, ?, ?, NULL, COALESCE(?, CURRENT_DATE))`,
        [produtorId, nota.contaPagamentoId ?? null, nota.areaId, pastoCompra, descricaoCompra,
          nota.fornecedor || 'Fornecedor não informado', nota.valorTotalNota ?? nota.valorCompra ?? null,
          nota.dataVencimentoCompra ?? null, nota.dataCompra]);
      await conexao.commit();
    } catch (erro) { await conexao.rollback(); throw erro; } finally { conexao.release(); }
    res.status(201).json({ quantidade: ids.length, ids, prefixoBrinco });
  } catch (erro) { next(erro); }
});

app.put('/api/animais/lote', async (req, res, next) => {
  try {
    const lote = loteAnimalEdicaoSchema.parse(req.body);
    const produtorId = produtorDaSessao(res);
    await validarDataTrava(produtorId, lote.dataCompra);
    const conexao = await pool.getConnection();
    try {
      await conexao.beginTransaction();
      await validarReferencias(conexao, produtorId, lote.contaPagamentoId ?? lote.contaBancariaId, lote.areaId, lote.pastoId);
      const marcadores = lote.animalIds.map(() => '?').join(',');
      const [animais] = await conexao.query<RowDataPacket[]>(
        `SELECT id, brinco, pasto_id AS pastoId, area_id AS areaId, status, aquisicao_id AS aquisicaoId FROM animais
         WHERE produtor_id=? AND id IN (${marcadores}) FOR UPDATE`, [produtorId, ...lote.animalIds]);
      if (animais.length !== lote.animalIds.length) throw new Error('LOTE_INCOMPLETO');
      const [vinculos] = await conexao.query<RowDataPacket[]>(
        'SELECT 1 FROM areas_pastos ap JOIN areas ar ON ar.id=ap.area_id JOIN pastos p ON p.id=ap.pasto_id WHERE ap.area_id=? AND ap.pasto_id=? AND ar.produtor_id=? AND p.produtor_id=? AND p.ativo=TRUE',
        [lote.areaId, lote.pastoId, produtorId, produtorId]);
      if (!vinculos.length) throw new Error('PASTO_DESTINO_INEXISTENTE');
      const largura = Math.max(3, String(lote.numeroInicial + lote.quantidade - 1).length);
      const valorCompraUnitario = lote.valorCompra ? Number((lote.valorCompra / lote.quantidade).toFixed(2)) : null;
      const ordenados = [...animais].sort((a, b) => String(a.brinco).localeCompare(String(b.brinco), undefined, { numeric: true }));
      const primeiraAquisicao = ordenados[0]?.aquisicaoId ?? null;
      let novaAquisicao: number | null = null;
      if (ordenados.every(animal => animal.aquisicaoId === primeiraAquisicao)) {
        if (primeiraAquisicao !== null) {
          await atualizarAquisicaoCompleta(conexao, produtorId, primeiraAquisicao, lote, lote.prefixoBrinco, ordenados.length);
        } else if (lote.dataCompra) {
          novaAquisicao = await criarAquisicao(conexao, produtorId, lote, lote.prefixoBrinco, ordenados.length);
        }
      }
      for (let indice = 0; indice < ordenados.length; indice++) {
        const atual = ordenados[indice];
        const brinco = `${lote.prefixoBrinco}-${String(lote.numeroInicial + indice).padStart(largura, '0')}`;
        const [duplicados] = await conexao.query<RowDataPacket[]>('SELECT id FROM animais WHERE produtor_id=? AND brinco=? AND id<>? LIMIT 1', [produtorId, brinco, atual.id]);
        if (duplicados.length) throw new Error('BRINCO_DUPLICADO');
        await conexao.execute(
          `UPDATE animais SET brinco=?,nome=?,especie=?,raca=?,sexo=?,data_nascimento=?,data_compra=?,valor_compra=?,fornecedor=?,numero_nota_fiscal=?,peso=?,status=?,pasto_id=?,area_id=?,observacoes=?,aquisicao_id=? WHERE id=? AND produtor_id=?`,
          [brinco,lote.nome,lote.especie,lote.raca,lote.sexo,lote.dataNascimento,lote.dataCompra,valorCompraUnitario,lote.fornecedor,lote.numeroNotaFiscal,lote.pesoMedio,lote.status,lote.pastoId,lote.areaId,lote.observacoes,novaAquisicao ?? atual.aquisicaoId,atual.id,produtorId]);
        if (Number(atual.pastoId) !== lote.pastoId || Number(atual.areaId) !== lote.areaId) await conexao.execute(
          `INSERT INTO historico_pastos (animal_id,pasto_origem_id,area_origem_id,pasto_destino_id,area_destino_id,observacao) VALUES (?,?,?,?,?,'Alteração do lote')`,
          [atual.id, atual.pastoId, atual.areaId, lote.pastoId, lote.areaId]);
        if (atual.status !== lote.status) await conexao.execute('INSERT INTO historico_status (animal_id,status_origem,status_destino) VALUES (?,?,?)', [atual.id, atual.status, lote.status]);
      }
      await conexao.commit();
      res.json({ quantidade: ordenados.length });
    } catch (erro) { await conexao.rollback(); throw erro; } finally { conexao.release(); }
  } catch (erro) { next(erro); }
});

async function validarPastoDestino(conexao: PoolConnection, produtorId: number, areaId: number, pastoId: number) {
  const [pastos] = await conexao.query<RowDataPacket[]>(`SELECT ap.pasto_id FROM areas_pastos ap
    JOIN areas ar ON ar.id = ap.area_id JOIN pastos p ON p.id = ap.pasto_id
    WHERE ap.area_id = ? AND ap.pasto_id = ? AND ar.produtor_id = ? AND p.produtor_id = ? AND p.ativo = TRUE FOR UPDATE`,
    [areaId, pastoId, produtorId, produtorId]);
  if (!pastos.length) throw new Error('PASTO_DESTINO_INEXISTENTE');
}

app.post('/api/animais/transferencia', async (req, res, next) => {
  try {
    const transferencia = transferenciaAnimaisSchema.parse(req.body);
    const produtorId=produtorDaSessao(res);
    const conexao = await pool.getConnection();
    try {
      await conexao.beginTransaction();
      const [pastosDestino] = await conexao.query<RowDataPacket[]>(
        'SELECT id FROM pastos WHERE id = ? AND produtor_id = ? AND ativo = TRUE FOR UPDATE',
        [transferencia.pastoDestinoId, produtorId]
      );
      if (!pastosDestino.length) throw new Error('PASTO_DESTINO_INEXISTENTE');

      const marcadores = transferencia.animalIds.map(() => '?').join(',');
      const [animais] = await conexao.query<RowDataPacket[]>(
        `SELECT id, pasto_id AS pastoId, area_id AS areaId FROM animais WHERE produtor_id=? AND id IN (${marcadores}) AND status = 'ATIVO' FOR UPDATE`,
        [produtorId,...transferencia.animalIds]
      );
      if (animais.length !== transferencia.animalIds.length) {
        throw new Error('ANIMAIS_TRANSFERENCIA_INVALIDOS');
      }

      const animaisMovidos = animais.filter((animal) => animal.pastoId !== transferencia.pastoDestinoId);
      for (const animal of animaisMovidos) {
        await conexao.execute('UPDATE animais SET pasto_id = ? WHERE id = ? AND produtor_id=?', [transferencia.pastoDestinoId, animal.id,produtorId]);
        await conexao.execute(
          `INSERT INTO historico_pastos (animal_id, pasto_origem_id, area_origem_id, pasto_destino_id, area_destino_id, observacao)
           VALUES (?, ?, ?, ?, ?, 'Transferência coletiva de pasto')`,
          [animal.id, animal.pastoId ?? null, animal.areaId ?? null, transferencia.pastoDestinoId, animal.areaId ?? null]
        );
      }
      await conexao.commit();
      res.json({ quantidade: animaisMovidos.length });
    } catch (erro) {
      await conexao.rollback();
      throw erro;
    } finally { conexao.release(); }
  } catch (erro) { next(erro); }
});

app.patch('/api/animais/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ mensagem: 'Informe um animal válido' });
    const { sexo, dataNascimento, peso, localizacao } = edicaoAnimalRelatorioSchema.parse(req.body);
    const produtorId = produtorDaSessao(res);
    const conexao = await pool.getConnection();
    try {
      await conexao.beginTransaction();
      if (localizacao) await validarPastoDestino(conexao, produtorId, localizacao.areaId, localizacao.pastoId);
      const [[animal]] = await conexao.query<RowDataPacket[]>(`SELECT pasto_id, area_id FROM animais
        WHERE id = ? AND produtor_id = ? FOR UPDATE`, [id, produtorId]);
      if (!animal) {
        await conexao.rollback();
        return res.status(404).json({ mensagem: 'Animal não encontrado' });
      }
      await conexao.execute(`UPDATE animais SET sexo = COALESCE(?, sexo),
        data_nascimento = IF(?, ?, data_nascimento), peso = IF(?, ?, peso),
        area_id = COALESCE(?, area_id), pasto_id = COALESCE(?, pasto_id)
        WHERE id = ? AND produtor_id = ?`, [
        sexo ?? null, dataNascimento !== undefined, dataNascimento ?? null, peso !== undefined, peso ?? null,
        localizacao?.areaId ?? null, localizacao?.pastoId ?? null, id, produtorId
      ]);
      if (localizacao && (animal.pasto_id !== localizacao.pastoId || animal.area_id !== localizacao.areaId)) {
        await conexao.execute(`INSERT INTO historico_pastos
          (animal_id, pasto_origem_id, area_origem_id, pasto_destino_id, area_destino_id, observacao)
          VALUES (?, ?, ?, ?, ?, ?)`, [id, animal.pasto_id, animal.area_id, localizacao.pastoId,
          localizacao.areaId, animal.pasto_id ? 'Transferência de pasto' : 'Entrada no pasto']);
      }
      await conexao.commit();
    } catch (erro) {
      await conexao.rollback();
      throw erro;
    } finally { conexao.release(); }
    res.status(204).end();
  } catch (erro) { next(erro); }
});

app.put('/api/animais/:id', async (req, res, next) => {
  try {
    const animal = animalSchema.parse(req.body);
    const produtorId=produtorDaSessao(res);
    const conexao = await pool.getConnection();
    let resultado: ResultSetHeader;
    try {
      await conexao.beginTransaction();
      await validarReferencias(conexao,produtorId,animal.contaBancariaId,animal.areaId,animal.pastoId);
      const[vinculos]=await conexao.query<RowDataPacket[]>('SELECT 1 FROM areas_pastos ap JOIN areas ar ON ar.id=ap.area_id JOIN pastos p ON p.id=ap.pasto_id WHERE ap.area_id=? AND ap.pasto_id=? AND ar.produtor_id=? AND p.produtor_id=?',[animal.areaId,animal.pastoId,produtorId,produtorId]);
      if(!vinculos.length)throw new Error('PASTO_DESTINO_INEXISTENTE');
      const [atual] = await conexao.query<RowDataPacket[]>(`SELECT a.pasto_id, a.area_id, a.status, a.aquisicao_id AS aquisicaoId
        FROM animais a WHERE a.id = ? AND a.produtor_id=? FOR UPDATE`, [req.params.id,produtorId]);
      let aquisicaoId: number | null = null;
      if (atual[0] && animal.origem === 'COMPRA') {
        aquisicaoId = atual[0].aquisicaoId;
        if (aquisicaoId !== null) {
          await atualizarAquisicaoCompleta(conexao, produtorId, aquisicaoId, animal, animal.brinco, 1);
        } else if (animal.dataCompra) {
          aquisicaoId = await criarAquisicao(conexao, produtorId, animal, animal.brinco, 1);
        }
      }
      [resultado] = await conexao.execute<ResultSetHeader>(`UPDATE animais SET brinco = ?, nome = ?, especie = ?, raca = ?, sexo = ?, origem = ?,
        data_nascimento = ?, data_compra = ?, valor_compra = ?, fornecedor = ?, numero_nota_fiscal = ?,
        peso = ?, status = ?, pasto_id = ?, area_id = ?, observacoes = ?, aquisicao_id = ? WHERE id = ? AND produtor_id=?`, [...valores(animal), aquisicaoId, req.params.id,produtorId]);
      const origem = atual[0]?.pasto_id ?? null;
      const destino = animal.pastoId ?? null;
      if (resultado.affectedRows && (origem !== destino || atual[0]?.area_id !== animal.areaId)) await conexao.execute(`INSERT INTO historico_pastos
        (animal_id, pasto_origem_id, area_origem_id, pasto_destino_id, area_destino_id, observacao) VALUES (?, ?, ?, ?, ?, ?)`,
        [req.params.id, origem, atual[0]?.area_id ?? null, destino, animal.areaId, destino ? (origem ? 'Transferência de pasto' : 'Entrada no pasto') : 'Saída do pasto']);
      if (resultado.affectedRows && atual[0]?.status !== animal.status) await conexao.execute(
        'INSERT INTO historico_status (animal_id, status_origem, status_destino) VALUES (?, ?, ?)',
        [req.params.id, atual[0]?.status ?? null, animal.status]
      );
      if(resultado.affectedRows&&animal.origem!=='COMPRA')await conexao.execute(`DELETE FROM lancamentos_financeiros WHERE produtor_id=? AND animal_id=? AND tipo='COMPRA_GADO'`,[produtorId,req.params.id]);
      if (resultado.affectedRows && atual[0]?.status !== 'VENDIDO' && animal.status === 'VENDIDO') {
        if (!animal.valorVenda || !animal.contaBancariaId) throw new Error('VENDA_SEM_DADOS_FINANCEIROS');
        await conexao.execute(`INSERT INTO lancamentos_financeiros
          (produtor_id,conta_bancaria_id, animal_id, area_id, pasto_id, tipo, categoria, descricao, valor, data_vencimento, data_efetivacao, data_lancamento)
          VALUES (?, ?, ?, ?, ?, 'ENTRADA', 'VENDA_GADO', ?, ?, CURRENT_DATE, CURRENT_DATE, CURRENT_DATE)`,
          [produtorId,animal.contaBancariaId, req.params.id, atual[0]?.area_id, atual[0]?.pasto_id, `Venda do animal ${animal.brinco}`, animal.valorVenda]);
      }
      await conexao.commit();
    } catch (erro) { await conexao.rollback(); throw erro; } finally { conexao.release(); }
    if (!resultado.affectedRows) return res.status(404).json({ mensagem: 'Animal não encontrado' });
    res.json({ id: Number(req.params.id), ...animal });
  } catch (erro) { next(erro); }
});

app.delete('/api/animais/:id', async (req, res, next) => {
  try {
    const [resultado] = await pool.execute<ResultSetHeader>('DELETE FROM animais WHERE id = ? AND produtor_id=?', [req.params.id,produtorDaSessao(res)]);
    if (!resultado.affectedRows) return res.status(404).json({ mensagem: 'Animal não encontrado' });
    res.status(204).send();
  } catch (erro) { next(erro); }
});

app.get('/api/areas', async (_req, res, next) => {
  try {
    const [linhas] = await pool.query<RowDataPacket[]>(
      `SELECT ar.id, ar.nome, ar.inscricao, p.id AS pastoId, p.nome AS pastoNome,
       p.capacidade, p.link_gps AS linkGps, CAST(p.area_ha AS DOUBLE) AS areaHa, p.observacoes, COUNT(a.id) AS totalAnimais
       FROM areas ar LEFT JOIN areas_pastos ap ON ap.area_id = ar.id LEFT JOIN pastos p ON p.id = ap.pasto_id AND p.produtor_id=ar.produtor_id
       LEFT JOIN animais a ON a.pasto_id = p.id AND a.area_id = ar.id
       WHERE ar.produtor_id=? GROUP BY ar.id, p.id ORDER BY ar.nome, p.nome`,[produtorDaSessao(res)]
    );
    const areas = new Map<number, { id: number; nome: string; inscricao: string; pastos: unknown[] }>();
    for (const linha of linhas) {
      if (!areas.has(linha.id)) areas.set(linha.id, { id: linha.id, nome: linha.nome, inscricao: linha.inscricao, pastos: [] });
      if (linha.pastoId) areas.get(linha.id)!.pastos.push({ id: linha.pastoId, nome: linha.pastoNome, capacidade: linha.capacidade, linkGps: linha.linkGps, areaHa: linha.areaHa==null?null:Number(linha.areaHa), observacoes: linha.observacoes, totalAnimais: Number(linha.totalAnimais) });
    }
    res.json([...areas.values()]);
  } catch (erro) { next(erro); }
});

app.post('/api/areas', async (req, res, next) => {
  try {
    const area = areaSchema.parse(req.body);
    const [resultado] = await pool.execute<ResultSetHeader>('INSERT INTO areas (produtor_id,nome, inscricao) VALUES (?, ?, ?)', [produtorDaSessao(res),area.nome, area.inscricao]);
    res.status(201).json({ id: resultado.insertId, ...area, pastos: [] });
  } catch (erro) { next(erro); }
});

app.put('/api/areas/:id', async (req, res, next) => {
  try {
    const area = areaSchema.parse(req.body);
    const [resultado] = await pool.execute<ResultSetHeader>(
      'UPDATE areas SET nome = ?, inscricao = ? WHERE id = ? AND produtor_id=?', [area.nome, area.inscricao, req.params.id,produtorDaSessao(res)]
    );
    if (!resultado.affectedRows) return res.status(404).json({ mensagem: 'Área não encontrada' });
    res.json({ id: Number(req.params.id), ...area });
  } catch (erro) { next(erro); }
});

app.get('/api/pastos/catalogo',async(_req,res,next)=>{try{const[linhas]=await pool.query<RowDataPacket[]>(`SELECT p.id,p.nome,p.capacidade,p.link_gps AS linkGps,CAST(p.area_ha AS DOUBLE) AS areaHa,p.observacoes,p.ativo,
  GROUP_CONCAT(DISTINCT ar.id ORDER BY ar.nome) AS areaIds,GROUP_CONCAT(DISTINCT ar.nome ORDER BY ar.nome SEPARATOR ', ') AS areaNome,
  GROUP_CONCAT(DISTINCT ar.inscricao ORDER BY ar.nome SEPARATOR ', ') AS inscricao,COUNT(DISTINCT CASE WHEN a.status='ATIVO' THEN a.id END) AS totalAnimais
  FROM pastos p LEFT JOIN areas_pastos ap ON ap.pasto_id=p.id LEFT JOIN areas ar ON ar.id=ap.area_id AND ar.produtor_id=p.produtor_id
  LEFT JOIN animais a ON a.pasto_id=p.id AND a.produtor_id=p.produtor_id WHERE p.produtor_id=? GROUP BY p.id ORDER BY p.ativo DESC,p.nome`,[produtorDaSessao(res)]);res.json(linhas.map(l=>({...l,id:Number(l.id),capacidade:l.capacidade==null?null:Number(l.capacidade),areaHa:l.areaHa==null?null:Number(l.areaHa),ativo:Boolean(l.ativo),areaIds:String(l.areaIds??'').split(',').filter(Boolean).map(Number),totalAnimais:Number(l.totalAnimais)})));}catch(erro){next(erro);}});
app.post('/api/pastos', async (req, res, next) => {
  try {
    const pasto = pastoSchema.parse(req.body);
    const produtorId=produtorDaSessao(res);
    const conexao=await pool.getConnection();let id:number;
    try{await conexao.beginTransaction();const[areasValidas]=await conexao.query<RowDataPacket[]>(`SELECT id FROM areas WHERE produtor_id=? AND id IN (${pasto.areaIds.map(()=>'?').join(',')})`,[produtorId,...pasto.areaIds]);if(areasValidas.length!==pasto.areaIds.length)throw new Error('AREA_INEXISTENTE');
      const[resultado]=await conexao.execute<ResultSetHeader>('INSERT INTO pastos (produtor_id,area_id,nome,capacidade,link_gps,area_ha,observacoes,ativo) VALUES (?,?,?,?,?,?,?,TRUE)',[produtorId,pasto.areaIds[0],pasto.nome,pasto.capacidade??null,pasto.linkGps,pasto.areaHa??null,pasto.observacoes]);id=resultado.insertId;
      for(const areaId of pasto.areaIds)await conexao.execute('INSERT IGNORE INTO areas_pastos(area_id,pasto_id) VALUES(?,?)',[areaId,id]);
      await conexao.commit();
    }catch(erro){await conexao.rollback();throw erro;}finally{conexao.release();}
    res.status(201).json({ id, ...pasto, totalAnimais: 0 });
  } catch (erro) { next(erro); }
});

app.put('/api/pastos/:id', async (req, res, next) => {
  try {
    const pasto = pastoSchema.parse(req.body);
    const produtorId=produtorDaSessao(res);
    const conexao=await pool.getConnection();let destinoId=0;
    try{await conexao.beginTransaction();
      const[areasValidas]=await conexao.query<RowDataPacket[]>(`SELECT id FROM areas WHERE produtor_id=? AND id IN (${pasto.areaIds.map(()=>'?').join(',')})`,[produtorId,...pasto.areaIds]);if(areasValidas.length!==pasto.areaIds.length)throw new Error('AREA_INEXISTENTE');
      const[origens]=await conexao.query<RowDataPacket[]>('SELECT id FROM pastos WHERE id=? AND produtor_id=? FOR UPDATE',[req.params.id,produtorId]);
      if(!origens[0])throw new Error('PASTO_ORIGEM_INEXISTENTE');
      destinoId=Number(req.params.id);
      await conexao.execute('UPDATE pastos SET area_id=?,nome=?,capacidade=?,link_gps=?,area_ha=?,observacoes=? WHERE id=? AND produtor_id=?',[pasto.areaIds[0],pasto.nome,pasto.capacidade??null,pasto.linkGps,pasto.areaHa??null,pasto.observacoes,destinoId,produtorId]);
      await conexao.execute('DELETE FROM areas_pastos WHERE pasto_id=?',[destinoId]);
      for(const areaId of pasto.areaIds)await conexao.execute('INSERT INTO areas_pastos(area_id,pasto_id) VALUES(?,?)',[areaId,destinoId]);
      await conexao.commit();
    }catch(erro){await conexao.rollback();throw erro;}finally{conexao.release();}
    res.json({ id: destinoId, ...pasto });
  } catch (erro) { next(erro); }
});

app.delete('/api/pastos/:id', async (req, res, next) => {
  try {
    const pastoId = Number(req.params.id);
    if (!Number.isInteger(pastoId) || pastoId <= 0) return res.status(400).json({ mensagem: 'Pasto inválido' });
    const [vinculos] = await pool.query<RowDataPacket[]>(
      'SELECT COUNT(*) AS animais FROM animais WHERE pasto_id = ? AND produtor_id=?',
      [pastoId,produtorDaSessao(res)]
    );
    const uso = vinculos[0];
    if (Number(uso?.animais)) {
      return res.status(409).json({ mensagem: 'Este pasto possui animais vinculados. Transfira ou exclua os animais antes de excluir o pasto.' });
    }
    const [resultado] = await pool.execute<ResultSetHeader>('DELETE FROM pastos WHERE id = ? AND produtor_id=?', [pastoId,produtorDaSessao(res)]);
    if (!resultado.affectedRows) return res.status(404).json({ mensagem: 'Pasto não encontrado' });
    res.status(204).send();
  } catch (erro) { next(erro); }
});

app.patch('/api/pastos/:id/status', async (req, res, next) => {
  try {
    const pastoId=Number(req.params.id),ativo=req.body.ativo;
    if(!Number.isInteger(pastoId)||pastoId<=0||typeof ativo!=='boolean')return res.status(400).json({mensagem:'Informe um pasto e um status válidos'});
    const[resultado]=await pool.execute<ResultSetHeader>('UPDATE pastos SET ativo=? WHERE id=? AND produtor_id=?',[ativo,pastoId,produtorDaSessao(res)]);
    if(!resultado.affectedRows)return res.status(404).json({mensagem:'Pasto não encontrado'});
    res.json({id:pastoId,ativo});
  }catch(erro){next(erro);}
});

app.get('/api/pastos', async (_req, res, next) => {
  try {
    const [pastos] = await pool.query<RowDataPacket[]>(
      `SELECT p.id, p.nome, p.capacidade, p.link_gps AS linkGps, CAST(p.area_ha AS DOUBLE) AS areaHa, p.observacoes, ar.id AS areaId,
       ar.nome AS areaNome, ar.inscricao, COUNT(CASE WHEN a.status='ATIVO' THEN a.id END) AS totalAnimais
       FROM pastos p JOIN areas_pastos ap ON ap.pasto_id=p.id JOIN areas ar ON ar.id=ap.area_id
       LEFT JOIN animais a ON a.pasto_id = p.id AND a.area_id=ar.id
       WHERE p.produtor_id=? AND ar.produtor_id=? AND p.ativo=TRUE GROUP BY p.id, ar.id
       ORDER BY ar.nome, p.nome`,[produtorDaSessao(res),produtorDaSessao(res)]
    );
    res.json(pastos.map((pasto) => ({ ...pasto, totalAnimais: Number(pasto.totalAnimais) })));
  } catch (erro) { next(erro); }
});

app.get('/api/relatorios/consolidado-pastos', async (req, res, next) => {
  try {
    const areaId = Number(req.query.areaId) || null;
    const [linhas] = await pool.query<RowDataPacket[]>(
      `SELECT p.id AS pastoId, p.nome AS pastoNome,
       p.capacidade, SUM(a.status = 'ATIVO') AS total, SUM(a.status = 'ATIVO' AND a.sexo = 'F') AS femeas, SUM(a.status = 'ATIVO' AND a.sexo = 'M') AS machos,
       SUM(a.status = 'ATIVO') AS ativos, SUM(a.status = 'VENDIDO') AS vendidos,
       SUM(a.status = 'MORTO') AS mortos, ROUND(SUM(COALESCE(a.peso, 0)), 2) AS pesoTotal
       FROM pastos p JOIN areas_pastos ap ON ap.pasto_id=p.id
       LEFT JOIN animais a ON a.pasto_id=p.id AND a.area_id=ap.area_id
       WHERE p.produtor_id=? AND (? IS NULL OR ap.area_id = ?) GROUP BY p.id, p.nome, p.capacidade ORDER BY p.nome`, [produtorDaSessao(res),areaId, areaId]
    );
    res.json(linhas.map((l) => ({ ...l, total: Number(l.total), femeas: Number(l.femeas), machos: Number(l.machos), ativos: Number(l.ativos), vendidos: Number(l.vendidos), mortos: Number(l.mortos), pesoTotal: Number(l.pesoTotal) })));
  } catch (erro) { next(erro); }
});

app.get('/api/relatorios/historico-pastos', async (req, res, next) => {
  try {
    const areaId = Number(req.query.areaId) || null;
    const dataInicio = String(req.query.dataInicio ?? '') || null;
    const dataFim = String(req.query.dataFim ?? '') || null;
    const [linhas] = await pool.query<RowDataPacket[]>(
      `SELECT h.id, h.movimentado_em AS movimentadoEm, h.observacao, a.id AS animalId, a.brinco, a.nome AS animalNome,
       CAST(a.valor_compra AS DOUBLE) AS valorCompra,
       po.nome AS pastoOrigem, ao.nome AS areaOrigem, ao.inscricao AS inscricaoOrigem,
       pd.nome AS pastoDestino, ad.nome AS areaDestino, ad.inscricao AS inscricaoDestino
       FROM historico_pastos h JOIN animais a ON a.id = h.animal_id
       LEFT JOIN pastos po ON po.id = h.pasto_origem_id LEFT JOIN areas ao ON ao.id = h.area_origem_id
       LEFT JOIN pastos pd ON pd.id = h.pasto_destino_id LEFT JOIN areas ad ON ad.id = h.area_destino_id
       WHERE a.produtor_id=? AND (? IS NULL OR ao.id = ? OR ad.id = ?)
       AND (? IS NULL OR DATE(h.movimentado_em) >= ?) AND (? IS NULL OR DATE(h.movimentado_em) <= ?)
       ORDER BY h.movimentado_em DESC, h.id DESC`, [produtorDaSessao(res),areaId, areaId, areaId, dataInicio, dataInicio, dataFim, dataFim]
    );
    res.json(linhas);
  } catch (erro) { next(erro); }
});

app.get('/api/relatorios/aquisicoes-vendas', async (_req, res, next) => {
  try {
    const [aquisicoes] = await pool.query<RowDataPacket[]>(
      `SELECT DATE_FORMAT(criado_em, '%Y-%m') AS mes, COUNT(*) AS total FROM animais
       WHERE produtor_id=? AND criado_em >= DATE_SUB(DATE_FORMAT(CURRENT_DATE, '%Y-%m-01'), INTERVAL 11 MONTH)
       GROUP BY mes`,[produtorDaSessao(res)]
    );
    const [vendas] = await pool.query<RowDataPacket[]>(
      `SELECT DATE_FORMAT(h.alterado_em, '%Y-%m') AS mes, COUNT(*) AS total FROM historico_status h JOIN animais a ON a.id=h.animal_id
       WHERE a.produtor_id=? AND h.status_destino = 'VENDIDO' AND h.alterado_em >= DATE_SUB(DATE_FORMAT(CURRENT_DATE, '%Y-%m-01'), INTERVAL 11 MONTH)
       GROUP BY mes`,[produtorDaSessao(res)]
    );
    const mapaAquisicoes = new Map(aquisicoes.map((l) => [l.mes, Number(l.total)]));
    const mapaVendas = new Map(vendas.map((l) => [l.mes, Number(l.total)]));
    const dados = [];
    const hoje = new Date();
    for (let i = 11; i >= 0; i--) {
      const data = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1);
      const mes = `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}`;
      dados.push({ mes, aquisicoes: mapaAquisicoes.get(mes) ?? 0, vendas: mapaVendas.get(mes) ?? 0 });
    }
    res.json(dados);
  } catch (erro) { next(erro); }
});

app.get('/api/relatorios/controle-animais', async (req, res, next) => {
  try {
    const dataInicio=String(req.query.dataInicio??''),dataFim=String(req.query.dataFim??'');
    const dataValida=/^\d{4}-\d{2}-\d{2}$/;
    if(!dataValida.test(dataInicio)||!dataValida.test(dataFim)||dataInicio>dataFim)return res.status(400).json({mensagem:'Informe um período válido'});
    res.json(await consultarControleAnimais(produtorDaSessao(res), dataInicio, dataFim));
  } catch(erro){next(erro);}
});

app.get('/api/relatorios/movimentacao-animais', async (req, res, next) => {
  try {
    const {ano, areaId} = req.query;
    if (typeof ano !== 'string' || !/^[1-9]\d{3}$/.test(ano)) {
      return res.status(400).json({mensagem: 'Informe um ano válido com quatro dígitos.'});
    }
    const semFiltro = areaId === undefined || areaId === '';
    if (!semFiltro && (typeof areaId !== 'string' || !/^[1-9]\d*$/.test(areaId) || !Number.isSafeInteger(Number(areaId)))) {
      return res.status(400).json({mensagem: 'Informe uma inscrição válida.'});
    }
    const relatorio = await consultarMovimentacaoAnimais(produtorDaSessao(res), Number(ano), semFiltro ? null : Number(areaId));
    if (!relatorio) return res.status(404).json({mensagem: 'Inscrição não encontrada.'});
    res.json(relatorio);
  } catch (erro) { next(erro); }
});

const dataMesSeguinte = (data: string, meses: number) => {
  const [ano, mes, dia] = data.split('-').map(Number);
  const ultimoDia = new Date(ano, mes + meses, 0).getDate();
  const destino = new Date(ano, mes - 1 + meses, Math.min(dia, ultimoDia));
  return `${destino.getFullYear()}-${String(destino.getMonth() + 1).padStart(2, '0')}-${String(destino.getDate()).padStart(2, '0')}`;
};

async function obterDataTrava(produtorId:number,banco:PoolConnection | typeof pool=pool){const[linhas]=await banco.query<RowDataPacket[]>(`SELECT DATE_FORMAT(data_trava,'%Y-%m-%d') AS dataTrava FROM travas_financeiras WHERE produtor_id=?`,[produtorId]);return linhas[0]?.dataTrava?String(linhas[0].dataTrava):null;}
async function validarDataTrava(produtorId:number,data:string|null|undefined,banco:PoolConnection | typeof pool=pool){const trava=await obterDataTrava(produtorId,banco);if(trava&&data&&data<=trava)throw new Error(`PERIODO_TRAVADO:${trava}`);}

app.get('/api/financeiro/trava',async(_req,res,next)=>{try{res.json({dataTrava:await obterDataTrava(Number(res.locals.sessao.produtorId))});}catch(erro){next(erro);}});
app.put('/api/financeiro/trava',async(req,res,next)=>{try{const dataTrava=String(req.body.dataTrava??''),s=res.locals.sessao;if(s.perfil!=='ADMIN')return res.status(403).json({mensagem:'Somente o administrador pode definir a trava financeira'});if(!/^\d{4}-\d{2}-\d{2}$/.test(dataTrava))return res.status(400).json({mensagem:'Informe uma data válida para a trava'});await pool.execute(`INSERT INTO travas_financeiras(produtor_id,data_trava,usuario_id) VALUES(?,?,?) ON DUPLICATE KEY UPDATE data_trava=VALUES(data_trava),usuario_id=VALUES(usuario_id)`,[s.produtorId,dataTrava,s.usuarioId]);res.json({dataTrava});}catch(erro){next(erro);}});

app.get('/api/vendas', async (_req, res, next) => {
  try {
    const [linhas] = await pool.query<RowDataPacket[]>(`SELECT v.id,v.area_id AS areaId,ar.nome AS areaNome,ar.nome AS produtorNome,ar.inscricao,
      v.numero_nota_fiscal AS numeroNotaFiscal,v.comprador_nome AS compradorNome,
      v.comprador_documento AS compradorDocumento,v.comprador_telefone AS compradorTelefone,
      v.comprador_endereco AS compradorEndereco,DATE_FORMAT(v.data_emissao,'%Y-%m-%d') AS dataEmissao,
      CAST(v.valor_total AS DOUBLE) AS valorTotal,DATE_FORMAT(v.data_primeiro_vencimento,'%Y-%m-%d') AS dataPrimeiroVencimento,
      v.quantidade_parcelas AS quantidadeParcelas,v.conta_bancaria_id AS contaBancariaId,c.nome AS contaNome,
      v.observacoes,v.status,GROUP_CONCAT(CONCAT(a.id, ':', REPLACE(a.brinco, ',', '')) ORDER BY a.brinco SEPARATOR ',') AS animaisTexto
      FROM vendas v JOIN areas ar ON ar.id=v.area_id LEFT JOIN contas_bancarias c ON c.id=v.conta_bancaria_id
      LEFT JOIN venda_animais va ON va.venda_id=v.id LEFT JOIN animais a ON a.id=va.animal_id
      WHERE v.produtor_id=? GROUP BY v.id ORDER BY v.data_emissao DESC,v.id DESC`,[produtorDaSessao(res)]);
    res.json(linhas.map(linha => ({...linha,id:Number(linha.id),areaId:Number(linha.areaId),
      quantidadeParcelas:linha.quantidadeParcelas===null?null:Number(linha.quantidadeParcelas),
      contaBancariaId:linha.contaBancariaId===null?null:Number(linha.contaBancariaId),
      animais:String(linha.animaisTexto??'').split(',').filter(Boolean).map(item=>{const separador=item.indexOf(':');return{id:Number(item.slice(0,separador)),brinco:item.slice(separador+1)};}),animaisTexto:undefined})));
  } catch (erro) { next(erro); }
});

const validarVenda = (body: Record<string, unknown>) => {
  const areaId=Number(body.areaId), animalIds=Array.isArray(body.animalIds)?body.animalIds.map(Number):[];
  const numeroNotaFiscal=String(body.numeroNotaFiscal??'').trim(), compradorNome=String(body.compradorNome??'').trim();
  const compradorDocumento=String(body.compradorDocumento??'').trim(), dataEmissao=String(body.dataEmissao??'');
  if(!Number.isInteger(areaId)||areaId<=0||!numeroNotaFiscal||!compradorNome||!compradorDocumento||!/^\d{4}-\d{2}-\d{2}$/.test(dataEmissao)||!animalIds.length||animalIds.some(id=>!Number.isInteger(id)||id<=0)) throw new Error('VENDA_DADOS_INVALIDOS');
  const quantidadeNotaFiscal=body.quantidadeNotaFiscal===null||body.quantidadeNotaFiscal===''||body.quantidadeNotaFiscal===undefined?null:Number(body.quantidadeNotaFiscal);
  if(quantidadeNotaFiscal!==null&&(!Number.isInteger(quantidadeNotaFiscal)||quantidadeNotaFiscal<1||quantidadeNotaFiscal!==new Set(animalIds).size)) throw new Error('VENDA_QUANTIDADE_DIVERGENTE');
  const valorTotal=Number(body.valorTotal);
  const dataPrimeiroVencimento=String(body.dataPrimeiroVencimento??'')||dataEmissao;
  const quantidadeParcelas=Number(body.quantidadeParcelas??1);
  const contaBancariaId=body.contaBancariaId===null||body.contaBancariaId===''||body.contaBancariaId===undefined?null:Number(body.contaBancariaId);
  if(!(valorTotal>0)||!Number.isInteger(quantidadeParcelas)||quantidadeParcelas<1||quantidadeParcelas>120) throw new Error('VENDA_FINANCEIRO_INCOMPLETO');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(dataPrimeiroVencimento)) throw new Error('VENDA_FINANCEIRO_INCOMPLETO');
  if(contaBancariaId!==null&&(!Number.isInteger(contaBancariaId)||contaBancariaId<=0)) throw new Error('VENDA_FINANCEIRO_INCOMPLETO');
  return {areaId,animalIds:[...new Set(animalIds)],numeroNotaFiscal,compradorNome,compradorDocumento,
    compradorTelefone:String(body.compradorTelefone??'').trim()||null,compradorEndereco:String(body.compradorEndereco??'').trim()||null,
    dataEmissao,valorTotal,dataPrimeiroVencimento,quantidadeParcelas,contaBancariaId,observacoes:String(body.observacoes??'').trim()||null};
};

async function salvarVenda(body: Record<string, unknown>, vendaId?: number, concluir=true,produtorId?:number) {
  const venda=validarVenda(body), conexao=await pool.getConnection();
  try {
    await conexao.beginTransaction();
    if(!produtorId)throw new Error('PRODUTOR_NAO_INFORMADO');
    await validarDataTrava(produtorId,venda.dataEmissao);
    const[areas]=await conexao.query<RowDataPacket[]>('SELECT id FROM areas WHERE id=? AND produtor_id=?',[venda.areaId,produtorId]);
    if(!areas.length)throw new Error('VENDA_ANIMAIS_INVALIDOS');
    if(venda.contaBancariaId){const[contas]=await conexao.query<RowDataPacket[]>('SELECT id FROM contas_bancarias WHERE id=? AND produtor_id=?',[venda.contaBancariaId,produtorId]);if(!contas.length)throw new Error('VENDA_FINANCEIRO_INCOMPLETO');}
    if(!vendaId){
      const [vendasExistentes]=await conexao.query<RowDataPacket[]>(
        'SELECT id,status FROM vendas WHERE produtor_id=? AND area_id=? AND numero_nota_fiscal=? LIMIT 1 FOR UPDATE',
        [produtorId,venda.areaId,venda.numeroNotaFiscal]
      );
      if(vendasExistentes.length){
        vendaId=Number(vendasExistentes[0].id);
      }
    }
    const animaisOriginais=new Set<number>();
    const marcadores=venda.animalIds.map(()=>'?').join(',');
    const [animais]=await conexao.query<RowDataPacket[]>(`SELECT a.id,a.brinco,a.status,ar.id AS areaId,a.pasto_id AS pastoId
      FROM animais a JOIN pastos p ON p.id=a.pasto_id JOIN areas ar ON ar.id=a.area_id
      WHERE a.produtor_id=? AND a.id IN (${marcadores}) FOR UPDATE`,[produtorId,...venda.animalIds]);
    if(animais.length!==venda.animalIds.length||animais.some(a=>Number(a.areaId)!==venda.areaId||(a.status!=='ATIVO'&&(!vendaId||a.status!=='VENDIDO')))) throw new Error('VENDA_ANIMAIS_INVALIDOS');
    let id=vendaId;
    if(id){
      const [existentes] = await conexao.query<RowDataPacket[]>(`
        SELECT va.animal_id AS id, v.status, v.area_id AS areaId, v.numero_nota_fiscal AS numeroNotaFiscal,
          v.data_emissao AS dataEmissao, v.valor_total AS valorTotal, v.data_primeiro_vencimento AS dataPrimeiroVencimento,
          v.quantidade_parcelas AS quantidadeParcelas, v.conta_bancaria_id AS contaBancariaId
        FROM venda_animais va JOIN vendas v ON v.id=va.venda_id
        WHERE va.venda_id=? AND v.produtor_id=? FOR UPDATE`, [id, produtorId]);
      if(!existentes.length)throw new Error('VENDA_ANIMAIS_INVALIDOS');
      const permitidos=new Set(existentes.map(a=>Number(a.id)));
      permitidos.forEach(animalId=>animaisOriginais.add(animalId));
      if(animais.some(a=>a.status==='VENDIDO'&&!permitidos.has(Number(a.id)))) throw new Error('VENDA_ANIMAIS_INVALIDOS');
      const original = existentes[0];
      const mesmaVenda = concluir && original.status === 'CONCLUIDA' &&
        Number(original.areaId) === venda.areaId && original.numeroNotaFiscal === venda.numeroNotaFiscal &&
        original.dataEmissao === venda.dataEmissao && Number(original.valorTotal) === venda.valorTotal &&
        (original.dataPrimeiroVencimento ?? original.dataEmissao) === venda.dataPrimeiroVencimento &&
        Number(original.quantidadeParcelas ?? 1) === venda.quantidadeParcelas &&
        (original.contaBancariaId === null ? null : Number(original.contaBancariaId)) === venda.contaBancariaId &&
        permitidos.size === venda.animalIds.length && venda.animalIds.every(animalId => permitidos.has(animalId));
      if (mesmaVenda) {
        // Corrigir o comprador sem recriar parcelas, baixas ou vínculos dos animais.
        await conexao.execute(`UPDATE vendas SET comprador_nome=?, comprador_documento=?, comprador_telefone=?,
          comprador_endereco=?, observacoes=? WHERE id=? AND produtor_id=?`,
          [venda.compradorNome, venda.compradorDocumento, venda.compradorTelefone, venda.compradorEndereco,
            venda.observacoes, id, produtorId]);
        await conexao.execute(`UPDATE lancamentos_financeiros SET fornecedor_cliente=?
          WHERE venda_id=? AND produtor_id=? AND tipo='ENTRADA'`, [venda.compradorNome, id, produtorId]);
        await conexao.commit();
        return id;
      }
      const [recebidos]=await conexao.query<RowDataPacket[]>('SELECT id FROM lancamentos_financeiros WHERE venda_id=? AND data_efetivacao IS NOT NULL LIMIT 1',[id]);
      if(recebidos.length) throw new Error('VENDA_JA_RECEBIDA');
      await conexao.execute(`UPDATE vendas SET area_id=?,numero_nota_fiscal=?,comprador_nome=?,comprador_documento=?,comprador_telefone=?,comprador_endereco=?,data_emissao=?,valor_total=?,data_primeiro_vencimento=?,quantidade_parcelas=?,conta_bancaria_id=?,observacoes=?,status=? WHERE id=? AND produtor_id=?`,[venda.areaId,venda.numeroNotaFiscal,venda.compradorNome,venda.compradorDocumento,venda.compradorTelefone,venda.compradorEndereco,venda.dataEmissao,venda.valorTotal,venda.dataPrimeiroVencimento,venda.quantidadeParcelas,venda.contaBancariaId,venda.observacoes,concluir?'CONCLUIDA':'RASCUNHO',id,produtorId]);
      await conexao.execute(`INSERT INTO historico_status (animal_id, status_origem, status_destino)
        SELECT a.id, a.status, 'ATIVO' FROM animais a JOIN venda_animais va ON va.animal_id=a.id
        WHERE va.venda_id=? AND a.produtor_id=? AND a.id NOT IN (${marcadores}) AND a.status <> 'ATIVO'`,
        [id, produtorId, ...venda.animalIds]);
      await conexao.execute(`UPDATE animais a JOIN venda_animais va ON va.animal_id=a.id SET a.status='ATIVO' WHERE va.venda_id=?`,[id]);
      await conexao.execute('DELETE FROM venda_animais WHERE venda_id=?',[id]);
      await conexao.execute('DELETE FROM lancamentos_financeiros WHERE venda_id=?',[id]);
    }else{
      const [resultado]=await conexao.execute<ResultSetHeader>(`INSERT INTO vendas (produtor_id,area_id,numero_nota_fiscal,comprador_nome,comprador_documento,comprador_telefone,comprador_endereco,data_emissao,valor_total,data_primeiro_vencimento,quantidade_parcelas,conta_bancaria_id,observacoes,status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,[produtorId,venda.areaId,venda.numeroNotaFiscal,venda.compradorNome,venda.compradorDocumento,venda.compradorTelefone,venda.compradorEndereco,venda.dataEmissao,venda.valorTotal,venda.dataPrimeiroVencimento,venda.quantidadeParcelas,venda.contaBancariaId,venda.observacoes,concluir?'CONCLUIDA':'RASCUNHO']);id=resultado.insertId;
    }
    for(const animal of animais){await conexao.execute('INSERT INTO venda_animais (venda_id,animal_id) VALUES (?,?)',[id,animal.id]);await conexao.execute(`UPDATE animais SET status='VENDIDO' WHERE id=?`,[animal.id]);if(!animaisOriginais.has(Number(animal.id)))await conexao.execute(`INSERT INTO historico_status (animal_id,status_origem,status_destino) VALUES (?,'ATIVO','VENDIDO')`,[animal.id]);}
    if(concluir&&venda.valorTotal&&venda.dataPrimeiroVencimento&&venda.quantidadeParcelas){
      const base=Math.floor(venda.valorTotal*100/venda.quantidadeParcelas)/100, diferenca=Number((venda.valorTotal-base*venda.quantidadeParcelas).toFixed(2));
      for(let indice=0;indice<venda.quantidadeParcelas;indice++) await conexao.execute(`INSERT INTO lancamentos_financeiros (produtor_id,conta_bancaria_id,venda_id,area_id,tipo,categoria,descricao,fornecedor_cliente,valor,data_vencimento,data_efetivacao,data_lancamento) VALUES (?,?,?,?, 'ENTRADA','Venda de animais',?,?,?,?,NULL,?)`,[produtorId,venda.contaBancariaId,id,venda.areaId,`Venda NF ${venda.numeroNotaFiscal} (${indice+1}/${venda.quantidadeParcelas}) - ${venda.animalIds.length} ${venda.animalIds.length===1?'animal':'animais'}`,venda.compradorNome,Number((base+(indice===venda.quantidadeParcelas-1?diferenca:0)).toFixed(2)),dataMesSeguinte(venda.dataPrimeiroVencimento,indice),venda.dataEmissao]);
    }
    await conexao.commit();return id!;
  } catch(erro){await conexao.rollback();throw erro;} finally{conexao.release();}
}

app.post('/api/vendas',async(req,res,next)=>{try{res.status(201).json({id:await salvarVenda(req.body,undefined,true,Number(res.locals.sessao.produtorId))});}catch(erro){next(erro);}});
app.put('/api/vendas/:id',async(req,res,next)=>{try{const id=Number(req.params.id);if(!Number.isInteger(id)||id<=0)return res.status(400).json({mensagem:'Venda inválida'});res.json({id:await salvarVenda(req.body,id,true,Number(res.locals.sessao.produtorId))});}catch(erro){next(erro);}});
app.post('/api/vendas/baixa',async(req,res,next)=>{try{res.status(201).json({id:await salvarVenda(req.body,undefined,false,Number(res.locals.sessao.produtorId))});}catch(erro){next(erro);}});

app.get('/api/financeiro/contas', async (_req, res, next) => {
  try {
    const [linhas] = await pool.query<RowDataPacket[]>(`SELECT c.id, c.nome, c.banco, c.agencia, c.conta, CAST(c.saldo_inicial AS DOUBLE) AS saldoInicial, c.principal,
      CAST(c.saldo_inicial + COALESCE(SUM(CASE WHEN l.data_efetivacao IS NULL THEN 0 WHEN l.tipo='ENTRADA' THEN l.valor ELSE -l.valor END),0) AS DOUBLE) AS saldo
      FROM contas_bancarias c LEFT JOIN lancamentos_financeiros l ON l.conta_bancaria_id=c.id AND l.produtor_id=c.produtor_id WHERE c.produtor_id=? GROUP BY c.id ORDER BY c.nome`,[produtorDaSessao(res)]);
    res.json(linhas.map(linha=>({...linha,principal:Boolean(linha.principal)})));
  } catch (erro) { next(erro); }
});

app.post('/api/financeiro/contas', async (req, res, next) => {
  try {
    const { nome, banco, agencia, conta, saldoInicial, principal } = req.body;
    if (!String(nome ?? '').trim() || !String(banco ?? '').trim()) return res.status(400).json({ mensagem: 'Nome da conta e banco são obrigatórios' });
    const produtorId=produtorDaSessao(res),conexao=await pool.getConnection();
    try{
      await conexao.beginTransaction();
      await conexao.query('SELECT id FROM contas_bancarias WHERE produtor_id=? FOR UPDATE',[produtorId]);
      if(Boolean(principal))await conexao.execute('UPDATE contas_bancarias SET principal=FALSE WHERE produtor_id=?',[produtorId]);
      const [resultado] = await conexao.execute<ResultSetHeader>(`INSERT INTO contas_bancarias
        (produtor_id,nome,banco,agencia,conta,saldo_inicial,principal) VALUES (?,?,?,?,?,?,?)`, [produtorId,String(nome).trim(), String(banco).trim(), agencia || null, conta || null, Number(saldoInicial) || 0,Boolean(principal)]);
      await conexao.commit();
      res.status(201).json({ id: resultado.insertId });
    }catch(erro){await conexao.rollback();throw erro;}finally{conexao.release();}
  } catch (erro) { next(erro); }
});

app.put('/api/financeiro/contas/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { nome, banco, agencia, conta, saldoInicial, principal } = req.body;
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ mensagem: 'Conta bancária inválida' });
    if (!String(nome ?? '').trim() || !String(banco ?? '').trim()) return res.status(400).json({ mensagem: 'Nome da conta e banco são obrigatórios' });
    const saldo = Number(saldoInicial);
    if (!Number.isFinite(saldo)) return res.status(400).json({ mensagem: 'Informe um saldo inicial válido' });
    const produtorId=produtorDaSessao(res),conexao=await pool.getConnection();
    try{
      await conexao.beginTransaction();
      const[contas]=await conexao.query<RowDataPacket[]>('SELECT id FROM contas_bancarias WHERE produtor_id=? FOR UPDATE',[produtorId]);
      if(!contas.some(item=>Number(item.id)===id)){await conexao.rollback();return res.status(404).json({ mensagem: 'Conta bancária não encontrada' });}
      if(Boolean(principal))await conexao.execute('UPDATE contas_bancarias SET principal=FALSE WHERE produtor_id=?',[produtorId]);
      await conexao.execute('UPDATE contas_bancarias SET nome=?, banco=?, agencia=?, conta=?, saldo_inicial=?, principal=? WHERE id=? AND produtor_id=?',[String(nome).trim(), String(banco).trim(), agencia || null, conta || null, saldo,Boolean(principal),id,produtorId]);
      await conexao.commit();
      res.json({ id });
    }catch(erro){await conexao.rollback();throw erro;}finally{conexao.release();}
  } catch (erro) { next(erro); }
});

app.get('/api/financeiro/categorias-despesa', async (_req, res, next) => {
  try {
    const produtorId=produtorDaSessao(res);
    const [categorias] = await pool.query<RowDataPacket[]>('SELECT id, nome, receita, despesa FROM categorias_despesa WHERE produtor_id=? ORDER BY nome',[produtorId]);
    const [subcategorias] = await pool.query<RowDataPacket[]>('SELECT s.id,s.categoria_id AS categoriaId,s.nome FROM subcategorias_despesa s JOIN categorias_despesa c ON c.id=s.categoria_id WHERE c.produtor_id=? ORDER BY s.nome',[produtorId]);
    res.json(categorias.map(c=>({...c,receita:Boolean(c.receita),despesa:Boolean(c.despesa),subcategorias:subcategorias.filter(s=>Number(s.categoriaId)===Number(c.id))})));
  } catch (erro) { next(erro); }
});

app.post('/api/financeiro/categorias-despesa', async (req, res, next) => {
  const conexao=await pool.getConnection();
  try {
    const nome = String(req.body.nome ?? '').trim(),subcategoria=String(req.body.subcategoria??'').trim(),receita=Boolean(req.body.receita),despesa=Boolean(req.body.despesa);
    if (!nome || nome.length > 60 || !subcategoria || subcategoria.length>100 || (!receita&&!despesa)) return res.status(400).json({ mensagem: 'Informe uma categoria e uma subcategoria válidas e marque Receita e/ou Despesa' });
    await conexao.beginTransaction();
    const [resultado] = await conexao.execute<ResultSetHeader>('INSERT INTO categorias_despesa (produtor_id,nome,receita,despesa) VALUES (?,?,?,?)', [produtorDaSessao(res),nome,receita,despesa]);
    const[sub]=await conexao.execute<ResultSetHeader>('INSERT INTO subcategorias_despesa (categoria_id,nome) VALUES (?,?)',[resultado.insertId,subcategoria]);
    await conexao.commit();
    res.status(201).json({ id: resultado.insertId, nome,receita,despesa,subcategorias:[{id:sub.insertId,categoriaId:resultado.insertId,nome:subcategoria}] });
  } catch (erro) { await conexao.rollback();next(erro); } finally{conexao.release();}
});

app.put('/api/financeiro/categorias-despesa/:id', async (req, res, next) => {
  const conexao = await pool.getConnection();
  try {
    const id = Number(req.params.id), nome = String(req.body.nome ?? '').trim(),receita=Boolean(req.body.receita),despesa=Boolean(req.body.despesa);
    if (!Number.isInteger(id) || id <= 0 || !nome || nome.length > 60 || (!receita&&!despesa)) return res.status(400).json({ mensagem: 'Informe uma categoria válida e marque Receita e/ou Despesa' });
    await conexao.beginTransaction();
    const produtorId=produtorDaSessao(res);
    const [atuais] = await conexao.query<RowDataPacket[]>('SELECT nome FROM categorias_despesa WHERE id=? AND produtor_id=? FOR UPDATE', [id,produtorId]);
    if (!atuais[0]) { await conexao.rollback(); return res.status(404).json({ mensagem: 'Categoria não encontrada' }); }
    const nomeAnterior = String(atuais[0].nome);
    await conexao.execute('UPDATE categorias_despesa SET nome=?,receita=?,despesa=? WHERE id=? AND produtor_id=?', [nome,receita,despesa,id,produtorId]);
    await conexao.execute('UPDATE lancamentos_financeiros SET categoria=? WHERE categoria=? AND produtor_id=?', [nome, nomeAnterior,produtorId]);
    await conexao.commit();
    const[subcategorias]=await conexao.query<RowDataPacket[]>('SELECT id,categoria_id AS categoriaId,nome FROM subcategorias_despesa WHERE categoria_id=? ORDER BY nome',[id]);
    res.json({ id, nome,receita,despesa,subcategorias });
  } catch (erro) { await conexao.rollback(); next(erro); } finally { conexao.release(); }
});

app.post('/api/financeiro/categorias-despesa/:id/subcategorias',async(req,res,next)=>{
  try{
    const categoriaId=Number(req.params.id),nome=String(req.body.nome??'').trim(),produtorId=produtorDaSessao(res);
    if(!Number.isInteger(categoriaId)||categoriaId<=0||!nome||nome.length>100)return res.status(400).json({mensagem:'Informe uma subcategoria válida'});
    const[categorias]=await pool.query<RowDataPacket[]>('SELECT id FROM categorias_despesa WHERE id=? AND produtor_id=?',[categoriaId,produtorId]);
    if(!categorias.length)return res.status(404).json({mensagem:'Categoria não encontrada'});
    const[resultado]=await pool.execute<ResultSetHeader>('INSERT INTO subcategorias_despesa (categoria_id,nome) VALUES (?,?)',[categoriaId,nome]);
    res.status(201).json({id:resultado.insertId,categoriaId,nome});
  }catch(erro){next(erro);}
});

app.put('/api/financeiro/subcategorias-despesa/:id',async(req,res,next)=>{
  const conexao=await pool.getConnection();
  try{
    const id=Number(req.params.id),categoriaId=Number(req.body.categoriaId),nome=String(req.body.nome??'').trim(),produtorId=produtorDaSessao(res);
    if(!Number.isInteger(id)||id<=0||!Number.isInteger(categoriaId)||categoriaId<=0||!nome||nome.length>100)return res.status(400).json({mensagem:'Informe uma subcategoria válida'});
    await conexao.beginTransaction();
    const[atuais]=await conexao.query<RowDataPacket[]>('SELECT s.nome,c.nome AS categoria FROM subcategorias_despesa s JOIN categorias_despesa c ON c.id=s.categoria_id WHERE s.id=? AND s.categoria_id=? AND c.produtor_id=? FOR UPDATE',[id,categoriaId,produtorId]);
    if(!atuais.length){await conexao.rollback();return res.status(404).json({mensagem:'Subcategoria não encontrada'});}
    await conexao.execute('UPDATE subcategorias_despesa SET nome=? WHERE id=?',[nome,id]);
    await conexao.execute('UPDATE lancamentos_financeiros SET subcategoria=? WHERE produtor_id=? AND categoria=? AND subcategoria=?',[nome,produtorId,atuais[0].categoria,atuais[0].nome]);
    await conexao.commit();res.json({id,categoriaId,nome});
  }catch(erro){await conexao.rollback();next(erro);}finally{conexao.release();}
});

app.get('/api/financeiro/fornecedores-clientes',async(_req,res,next)=>{try{
  const[linhas]=await pool.query<RowDataPacket[]>(`SELECT id,nome,documento,telefone,endereco,cliente,fornecedor,ativo FROM fornecedores_clientes WHERE produtor_id=? ORDER BY ativo DESC,nome`,[produtorDaSessao(res)]);
  res.json(linhas.map(l=>({...l,id:Number(l.id),cliente:Boolean(l.cliente),fornecedor:Boolean(l.fornecedor),ativo:Boolean(l.ativo)})));
}catch(erro){next(erro);}});

app.post('/api/financeiro/fornecedores-clientes',async(req,res,next)=>{try{
  const produtorId=produtorDaSessao(res),nome=String(req.body.nome??'').trim(),documento=String(req.body.documento??'').trim()||null,telefone=String(req.body.telefone??'').trim()||null,endereco=String(req.body.endereco??'').trim()||null,cliente=Boolean(req.body.cliente),fornecedor=Boolean(req.body.fornecedor);
  if(!nome||nome.length>150||(!cliente&&!fornecedor))return res.status(400).json({mensagem:'Informe o nome e marque Cliente e/ou Fornecedor'});
  const[resultado]=await pool.execute<ResultSetHeader>('INSERT INTO fornecedores_clientes (produtor_id,nome,documento,telefone,endereco,cliente,fornecedor) VALUES (?,?,?,?,?,?,?)',[produtorId,nome,documento,telefone,endereco,cliente,fornecedor]);
  res.status(201).json({id:resultado.insertId,nome,documento,telefone,endereco,cliente,fornecedor,ativo:true});
}catch(erro){next(erro);}});

app.put('/api/financeiro/fornecedores-clientes/:id',async(req,res,next)=>{try{
  const id=Number(req.params.id),produtorId=produtorDaSessao(res),nome=String(req.body.nome??'').trim(),documento=String(req.body.documento??'').trim()||null,telefone=String(req.body.telefone??'').trim()||null,endereco=String(req.body.endereco??'').trim()||null,cliente=Boolean(req.body.cliente),fornecedor=Boolean(req.body.fornecedor),ativo=req.body.ativo!==false;
  if(!Number.isInteger(id)||!nome||nome.length>150||(!cliente&&!fornecedor))return res.status(400).json({mensagem:'Informe o nome e marque Cliente e/ou Fornecedor'});
  const conexao=await pool.getConnection();try{await conexao.beginTransaction();const[atuais]=await conexao.query<RowDataPacket[]>('SELECT nome FROM fornecedores_clientes WHERE id=? AND produtor_id=? FOR UPDATE',[id,produtorId]);if(!atuais.length){await conexao.rollback();return res.status(404).json({mensagem:'Fornecedor/cliente não encontrado'});}await conexao.execute('UPDATE fornecedores_clientes SET nome=?,documento=?,telefone=?,endereco=?,cliente=?,fornecedor=?,ativo=? WHERE id=?',[nome,documento,telefone,endereco,cliente,fornecedor,ativo,id]);await conexao.execute('UPDATE lancamentos_financeiros SET fornecedor_cliente=? WHERE fornecedor_cliente_id=? AND produtor_id=?',[nome,id,produtorId]);await conexao.commit();res.json({id,nome,documento,telefone,endereco,cliente,fornecedor,ativo});}catch(erro){await conexao.rollback();throw erro;}finally{conexao.release();}
}catch(erro){next(erro);}});

app.get('/api/financeiro/lancamentos', async (req, res, next) => {
  try {
    const filtroVenda = req.query.vendaId;
    const params = [produtorDaSessao(res)];
    if (filtroVenda !== undefined) {
      const vendaId = Number(filtroVenda);
      if (typeof filtroVenda !== 'string' || !/^\d+$/.test(filtroVenda) || !Number.isSafeInteger(vendaId) || vendaId <= 0) {
        return res.status(400).json({ mensagem: 'Informe uma venda válida.' });
      }
      params.push(vendaId, vendaId);
    }
    const [linhas] = await pool.query<RowDataPacket[]>(`SELECT l.id,l.conta_bancaria_id AS contaBancariaId,l.animal_id AS animalId,l.area_id AS areaId,l.pasto_id AS pastoId,l.tipo,l.categoria,l.subcategoria,l.descricao,CAST(l.valor AS DOUBLE) AS valor,
      DATE_FORMAT(l.data_lancamento,'%Y-%m-%d') AS dataLancamento,
      DATE_FORMAT(l.data_vencimento,'%Y-%m-%d') AS dataVencimento,
      DATE_FORMAT(l.data_efetivacao,'%Y-%m-%d') AS dataEfetivacao,
      l.fornecedor_cliente_id AS fornecedorClienteId,COALESCE(fc.nome,l.fornecedor_cliente,l.descricao) AS fornecedorCliente,c.nome AS contaNome,a.brinco,
      ar.nome AS areaNome,p.nome AS pastoNome,
      CASE WHEN v.id IS NOT NULL THEN 'VENDA' WHEN aq.id IS NOT NULL THEN 'COMPRA' END AS tipoVinculoGado,
      COALESCE(v.id, aq.id) AS vinculoGadoId,
      CASE WHEN v.id IS NOT NULL THEN CONCAT_WS(' · ', CONCAT('NF ', v.numero_nota_fiscal), v.comprador_nome)
           WHEN aq.id IS NOT NULL THEN CONCAT_WS(' · ', COALESCE(CONCAT('NF ', NULLIF(aq.numero_nota_fiscal, '')), aq.referencia), aq.fornecedor)
      END AS descricaoVinculoGado
      FROM lancamentos_financeiros l LEFT JOIN contas_bancarias c ON c.id=l.conta_bancaria_id
      LEFT JOIN fornecedores_clientes fc ON fc.id=l.fornecedor_cliente_id LEFT JOIN animais a ON a.id=l.animal_id LEFT JOIN areas ar ON ar.id=l.area_id
      LEFT JOIN vendas v ON v.id=l.despesa_venda_id AND v.produtor_id=l.produtor_id
      LEFT JOIN aquisicoes_animais aq ON aq.id=l.despesa_aquisicao_id AND aq.produtor_id=l.produtor_id
      LEFT JOIN pastos p ON p.id=l.pasto_id WHERE l.produtor_id=?
      ${filtroVenda === undefined ? '' : 'AND (l.venda_id=? OR l.despesa_venda_id=?)'}
      ORDER BY l.data_vencimento ASC,l.id ASC`, params);
    res.json(linhas);
  } catch (erro) { next(erro); }
});

async function buscarDespesaGado(banco: PoolConnection | typeof pool, id: string, produtorId: number, bloquear = false) {
  if (!/^\d+$/.test(id)) return undefined;
  const [linhas] = await banco.execute<RowDataPacket[]>(`SELECT id, DATE_FORMAT(data_lancamento, '%Y-%m-%d') AS dataEmissao
    FROM lancamentos_financeiros WHERE id=? AND produtor_id=? AND tipo='SAIDA'${bloquear ? ' FOR UPDATE' : ''}`,
    [id, produtorId]);
  return linhas[0];
}

async function listarMovimentosGado(produtorId: number, dataEmissao: string) {
    const [movimentos] = await pool.execute<RowDataPacket[]>(`
      SELECT 'COMPRA' AS tipo, aq.id, aq.numero_nota_fiscal AS notaFiscal, aq.fornecedor AS parceiro,
        aq.referencia, ar.inscricao, aq.quantidade, NULL AS status
      FROM aquisicoes_animais aq LEFT JOIN areas ar ON ar.id=aq.area_id
      WHERE aq.produtor_id=? AND aq.data_compra=? AND EXISTS (SELECT 1 FROM animais a WHERE a.aquisicao_id=aq.id AND a.produtor_id=aq.produtor_id)
      UNION ALL
      SELECT 'VENDA', v.id, v.numero_nota_fiscal, v.comprador_nome, NULL, ar.inscricao,
        (SELECT COUNT(*) FROM venda_animais va WHERE va.venda_id=v.id), v.status
      FROM vendas v LEFT JOIN areas ar ON ar.id=v.area_id
      WHERE v.produtor_id=? AND v.data_emissao=?
      ORDER BY tipo, parceiro, notaFiscal, id`,
      [produtorId, dataEmissao, produtorId, dataEmissao]);
    return movimentos.map(m => ({ ...m, id: Number(m.id), quantidade: Number(m.quantidade) }));
}

app.get('/api/financeiro/movimentos-gado', async (req, res, next) => {
  try {
    const dataEmissao = String(req.query.dataEmissao ?? '');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dataEmissao) || !Number.isFinite(Date.parse(dataEmissao)) ||
        new Date(dataEmissao).toISOString().slice(0, 10) !== dataEmissao) {
      return res.status(400).json({ mensagem: 'Informe uma data de emissão válida.' });
    }
    res.json({ dataEmissao, movimentos: await listarMovimentosGado(produtorDaSessao(res), dataEmissao) });
  } catch (erro) { next(erro); }
});

app.get('/api/financeiro/lancamentos/:id/vinculo-gado', async (req, res, next) => {
  try {
    const produtorId = produtorDaSessao(res);
    const despesa = await buscarDespesaGado(pool, req.params.id, produtorId);
    if (!despesa) return res.status(404).json({ mensagem: 'Despesa não encontrada.' });
    res.json({ dataEmissao: despesa.dataEmissao, movimentos: await listarMovimentosGado(produtorId, despesa.dataEmissao) });
  } catch (erro) { next(erro); }
});

async function validarVinculoGado(conexao: PoolConnection, produtorId: number, dataEmissao: string, tipoLancamento: string, valor: unknown) {
  if (valor == null) return { vendaId: null, aquisicaoId: null };
  const vinculo = valor as Partial<{ tipo: string; id: number }>;
  const { tipo, id } = vinculo;
  if (tipoLancamento !== 'SAIDA' || (tipo !== 'COMPRA' && tipo !== 'VENDA') ||
      typeof id !== 'number' || !Number.isSafeInteger(id) || id <= 0) throw new Error('VINCULO_GADO_INVALIDO');
  const consulta = tipo === 'VENDA'
    ? 'SELECT id FROM vendas WHERE id=? AND produtor_id=? AND data_emissao=? FOR SHARE'
    : `SELECT id FROM aquisicoes_animais aq WHERE id=? AND produtor_id=? AND data_compra=?
       AND EXISTS (SELECT 1 FROM animais a WHERE a.aquisicao_id=aq.id AND a.produtor_id=aq.produtor_id) FOR SHARE`;
  const [movimentos] = await conexao.execute<RowDataPacket[]>(consulta, [id, produtorId, dataEmissao]);
  if (!movimentos.length) throw new Error('VINCULO_GADO_DATA_INVALIDA');
  return { vendaId: tipo === 'VENDA' ? id : null, aquisicaoId: tipo === 'COMPRA' ? id : null };
}

app.put('/api/financeiro/lancamentos/:id/vinculo-gado', async (req, res, next) => {
  const vinculo: unknown = req.body?.vinculo;
  if (vinculo === undefined) {
    return res.status(400).json({ mensagem: 'Selecione uma compra ou venda válida.' });
  }
  try {
    const produtorId = produtorDaSessao(res);
    const conexao = await pool.getConnection();
    try {
      await conexao.beginTransaction();
      const despesa = await buscarDespesaGado(conexao, req.params.id, produtorId, true);
      if (!despesa) {
        await conexao.rollback();
        return res.status(404).json({ mensagem: 'Despesa não encontrada.' });
      }
      await validarDataTrava(produtorId, despesa.dataEmissao, conexao);

      const { vendaId, aquisicaoId } = await validarVinculoGado(conexao, produtorId, despesa.dataEmissao, 'SAIDA', vinculo);
      await conexao.execute(`UPDATE lancamentos_financeiros SET despesa_venda_id=?, despesa_aquisicao_id=?
        WHERE id=? AND produtor_id=?`, [vendaId, aquisicaoId, despesa.id, produtorId]);
      await conexao.commit();
      res.status(204).end();
    } catch (erro) { await conexao.rollback(); throw erro; } finally { conexao.release(); }
  } catch (erro) { next(erro); }
});

app.get('/api/financeiro/extrato', async (req, res, next) => {
  try {
    const contaBancariaId = Number(req.query.contaBancariaId);
    const dataInicio = String(req.query.dataInicio ?? '');
    const dataFim = String(req.query.dataFim ?? '');
    const dataValida = /^\d{4}-\d{2}-\d{2}$/;
    if (!Number.isInteger(contaBancariaId) || contaBancariaId <= 0 || !dataValida.test(dataInicio) || !dataValida.test(dataFim) || dataInicio > dataFim) {
      return res.status(400).json({ mensagem: 'Informe a conta bancária e um período válido' });
    }
    const [contas] = await pool.query<RowDataPacket[]>(
      `SELECT c.id, c.nome, c.banco, c.agencia, c.conta,
       CAST(c.saldo_inicial + COALESCE(SUM(CASE WHEN l.data_efetivacao < ? THEN
         CASE WHEN l.tipo = 'ENTRADA' THEN l.valor ELSE -l.valor END ELSE 0 END), 0) AS DOUBLE) AS saldoInicial
       FROM contas_bancarias c LEFT JOIN lancamentos_financeiros l ON l.conta_bancaria_id = c.id
       WHERE c.id = ? AND c.produtor_id=? GROUP BY c.id`, [dataInicio, contaBancariaId,produtorDaSessao(res)]
    );
    if (!contas[0]) return res.status(404).json({ mensagem: 'Conta bancária não encontrada' });
    const [linhas] = await pool.query<RowDataPacket[]>(
      `SELECT l.id, DATE_FORMAT(l.data_efetivacao, '%Y-%m-%d') AS data,
       l.descricao, COALESCE(l.fornecedor_cliente, l.descricao) AS favorecido,
       l.tipo, CAST(l.valor AS DOUBLE) AS valor
       FROM lancamentos_financeiros l
       WHERE l.conta_bancaria_id = ? AND l.produtor_id=? AND l.data_efetivacao BETWEEN ? AND ?
       ORDER BY l.data_efetivacao, l.id`, [contaBancariaId,produtorDaSessao(res),dataInicio, dataFim]
    );
    let saldo = Number(contas[0].saldoInicial);
    const movimentos = linhas.map((linha) => {
      const valor = Number(linha.valor);
      const entrada = linha.tipo === 'ENTRADA' ? valor : 0;
      const saida = linha.tipo === 'ENTRADA' ? 0 : valor;
      saldo = Number((saldo + entrada - saida).toFixed(2));
      return { id: Number(linha.id), data: linha.data, descricao: linha.descricao, favorecido: linha.favorecido, entrada, saida, saldo };
    });
    res.json({ conta: { id: Number(contas[0].id), nome: contas[0].nome, banco: contas[0].banco, agencia: contas[0].agencia, numero: contas[0].conta }, saldoInicial: Number(contas[0].saldoInicial), saldoFinal: saldo, movimentos });
  } catch (erro) { next(erro); }
});

const colunasDataDre = new Map([
  ['PAGAMENTO','data_efetivacao'],
  ['VENCIMENTO','data_vencimento']
]);

function parcelasDre(colunaData: string, porMes: boolean) {
  const mes = porMes ? `DATE_FORMAT(l.${colunaData},'%Y-%m')` : "''";
  return `SELECT l.venda_id, ${mes} AS mes, SUM(l.valor) AS valor,
      MIN(l.${colunaData}) AS data_referencia
    FROM lancamentos_financeiros l
    WHERE l.produtor_id=? AND l.tipo='ENTRADA' AND l.venda_id IS NOT NULL
      AND l.${colunaData}>=? AND l.${colunaData}${porMes ? '<' : '<='}?
    GROUP BY l.venda_id,mes`;
}

async function consultarDre(produtorId: number, colunaData: string, inicio: string, fim: string, analise: boolean) {
  const mes = (data: string) => analise ? `DATE_FORMAT(${data},'%Y-%m')` : "''";
  const limite = analise ? '<' : '<=';
  const [detalhes] = await pool.query<RowDataPacket[]>(`
    SELECT mes,grupo,categoria,detalhe,CAST(SUM(valor) AS DOUBLE) AS valor FROM (
      SELECT ${mes('l.'+colunaData)} AS mes,
        CASE WHEN l.tipo='ENTRADA' THEN 'RECEITA' ELSE 'DESPESA' END AS grupo,
        CASE WHEN LOWER(l.categoria)='venda de animais' THEN 'Venda de animais' ELSE l.categoria END AS categoria,
        COALESCE(NULLIF(TRIM(v.comprador_nome),''),NULLIF(TRIM(fc.nome),''),
          NULLIF(TRIM(l.fornecedor_cliente),''),'Sem fornecedor ou cliente') AS detalhe,l.valor
      FROM lancamentos_financeiros l
      LEFT JOIN vendas v ON v.id=l.venda_id AND v.produtor_id=l.produtor_id AND l.tipo='ENTRADA'
      LEFT JOIN fornecedores_clientes fc ON fc.id=l.fornecedor_cliente_id AND fc.produtor_id=l.produtor_id
      WHERE l.produtor_id=? AND l.tipo<>'COMPRA_GADO' AND l.${colunaData}>=? AND l.${colunaData}${limite}?
      UNION ALL
      SELECT p.mes,${analise ? "'CUSTO','Custo dos animais vendidos'" : "'DESPESA','Custo de aquisição de gado'"},
        COALESCE(NULLIF(TRIM(a.fornecedor),''),'Sem fornecedor ou cliente'),
        COALESCE(a.valor_compra,0) * COALESCE(p.valor/NULLIF(v.valor_total,0),0)
      FROM (${parcelasDre(colunaData,analise)}) p
      JOIN vendas v ON v.id=p.venda_id AND v.produtor_id=? AND v.status='CONCLUIDA'
      JOIN venda_animais va ON va.venda_id=v.id
      JOIN animais a ON a.id=va.animal_id AND a.produtor_id=v.produtor_id
    ) dre GROUP BY mes,grupo,categoria,detalhe ORDER BY mes,grupo DESC,categoria,detalhe`,
    [produtorId,inicio,fim,produtorId,inicio,fim,produtorId]);

  const categorias = new Map<string, {mes:string; grupo:string; categoria:string; valor:number; detalhes:{nome:string; valor:number}[]}>();
  for (const item of detalhes) {
    const chave = JSON.stringify([item.mes,item.grupo,item.categoria]);
    let linha = categorias.get(chave);
    if (!linha) {
      linha = {mes:item.mes,grupo:item.grupo,categoria:item.categoria,valor:0,detalhes:[]};
      categorias.set(chave,linha);
    }
    linha.valor = Number((linha.valor + item.valor).toFixed(2));
    linha.detalhes.push({nome:item.detalhe,valor:item.valor});
  }
  return {linhas:[...categorias.values()],detalhes};
}

app.get('/api/financeiro/dre', async (req, res, next) => {
  try {
    const dataInicio = String(req.query.dataInicio ?? '');
    const dataFim = String(req.query.dataFim ?? '');
    const criterioData=String(req.query.criterioData??'PAGAMENTO');
    const colunaData=colunasDataDre.get(criterioData);
    const dataValida = /^\d{4}-\d{2}-\d{2}$/;
    if (!dataValida.test(dataInicio) || !dataValida.test(dataFim) || dataInicio > dataFim || !colunaData) {
      return res.status(400).json({ mensagem: 'Informe um período válido para gerar a DRE' });
    }

    const {linhas} = await consultarDre(produtorDaSessao(res),colunaData,dataInicio,dataFim,false);
    const receitas = linhas.filter(l => l.grupo==='RECEITA').map(({categoria,valor,detalhes}) => ({categoria,valor,detalhes}));
    const despesas = linhas.filter(l => l.grupo==='DESPESA').map(({categoria,valor,detalhes}) => ({categoria,valor,detalhes}));
    const totalReceitas = receitas.reduce((total, item) => total + item.valor, 0);
    const totalDespesas = despesas.reduce((total, item) => total + item.valor, 0);
    const [animaisVendidos] = await pool.query<RowDataPacket[]>(`SELECT a.id,a.brinco,a.sexo,
      DATE_FORMAT(a.data_compra,'%Y-%m-%d') AS dataCompra,DATE_FORMAT(v.data_emissao,'%Y-%m-%d') AS dataVenda,
      TIMESTAMPDIFF(MONTH,a.data_nascimento,v.data_emissao) AS idadeMeses,
      CAST(COALESCE(a.valor_compra,0)*COALESCE(p.valor/NULLIF(v.valor_total,0),0) AS DOUBLE) AS valorCompra,
      CAST(p.valor/(SELECT COUNT(*) FROM venda_animais vx WHERE vx.venda_id=v.id) AS DOUBLE) AS valorVenda
      FROM (${parcelasDre(colunaData,false)}) p
      JOIN vendas v ON v.id=p.venda_id AND v.produtor_id=? AND v.status='CONCLUIDA'
      JOIN venda_animais va ON va.venda_id=v.id JOIN animais a ON a.id=va.animal_id AND a.produtor_id=v.produtor_id
      ORDER BY p.data_referencia,a.brinco`,[produtorDaSessao(res),dataInicio,dataFim,produtorDaSessao(res)]);
    res.json({ dataInicio, dataFim, receitas, despesas, totalReceitas, totalDespesas,
      resultado: Number((totalReceitas - totalDespesas).toFixed(2)),
      animaisVendidos: animaisVendidos.map(a=>({...a,id:Number(a.id),idadeMeses:a.idadeMeses===null?null:Number(a.idadeMeses),
        valorCompra:Number(a.valorCompra),valorVenda:Number(a.valorVenda),resultado:Number((Number(a.valorVenda)-Number(a.valorCompra)).toFixed(2))})) });
  } catch (erro) { next(erro); }
});

app.get('/api/financeiro/dre-analise', async (req,res,next)=>{
  try{
    const mesFinal=String(req.query.mesFinal??''),criterioData=String(req.query.criterioData??'PAGAMENTO');
    const colunaData=colunasDataDre.get(criterioData);
    if(!/^\d{4}-\d{2}$/.test(mesFinal)||!colunaData)return res.status(400).json({mensagem:'Informe um mês e um critério de data válidos para a análise da DRE'});
    const ano=Number(mesFinal.slice(0,4)),mes=Number(mesFinal.slice(5,7));
    if(ano!==new Date().getFullYear()||mes<1||mes>12)return res.status(400).json({mensagem:'A análise deve usar o ano corrente'});
    const inicio=`${ano}-01-01`,fim=dataMesSeguinte(`${mesFinal}-01`,1);
    const {linhas,detalhes} = await consultarDre(produtorDaSessao(res),colunaData,inicio,fim,true);
    const meses=Array.from({length:mes},(_,i)=>`${ano}-${String(i+1).padStart(2,'0')}`);
    const totais=new Map<string,number>();for(const l of linhas)totais.set(`${l.mes}|${l.grupo}`,(totais.get(`${l.mes}|${l.grupo}`)??0)+Number(l.valor));
    const anteriores=new Map<string,number>();
    const dados=linhas.map(l=>{const valor=Number(l.valor),chave=`${l.grupo}|${l.categoria}`,anterior=anteriores.get(chave)??0;anteriores.set(chave,valor);return{mes:l.mes,grupo:l.grupo,categoria:l.categoria,valor,vertical:totais.get(`${l.mes}|${l.grupo}`)?Number((valor/(totais.get(`${l.mes}|${l.grupo}`)??1)*100).toFixed(2)):0,horizontal:anterior?Number(((valor-anterior)/anterior*100).toFixed(2)):null};});
    res.json({inicio,mesFinal,meses,dados,detalhes});
  }catch(erro){next(erro);}
});

app.get('/api/financeiro/demonstrativo-vendas',async(req,res,next)=>{try{
  const dataInicio=String(req.query.dataInicio??''),dataFim=String(req.query.dataFim??'');
  const areaIdTexto=String(req.query.areaId??'').trim(),areaId=areaIdTexto?Number(areaIdTexto):null;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(dataInicio)||!/^\d{4}-\d{2}-\d{2}$/.test(dataFim)||dataInicio>dataFim)
    return res.status(400).json({mensagem:'Informe um período válido para o demonstrativo de vendas'});
  if(areaIdTexto&&(!Number.isSafeInteger(areaId)||areaId!<=0))return res.status(400).json({mensagem:'Selecione uma inscrição válida'});
  const[linhas]=await pool.query<RowDataPacket[]>(`SELECT a.id,a.brinco,a.sexo,
    DATE_FORMAT(a.data_compra,'%Y-%m-%d') AS dataCompra,DATE_FORMAT(v.data_emissao,'%Y-%m-%d') AS dataVenda,
    TIMESTAMPDIFF(MONTH,a.data_nascimento,v.data_emissao) AS idadeMeses,
    CAST(COALESCE(a.valor_compra,0) AS DOUBLE) AS valorCompra,
    CAST(COALESCE(v.valor_total,0)/NULLIF(COUNT(*) OVER(PARTITION BY v.id),0) AS DOUBLE) AS valorVenda
    FROM vendas v JOIN venda_animais va ON va.venda_id=v.id JOIN animais a ON a.id=va.animal_id
    WHERE v.produtor_id=? AND v.status='CONCLUIDA' AND v.data_emissao BETWEEN ? AND ? AND (? IS NULL OR v.area_id=?) ORDER BY v.data_emissao,a.brinco`,[produtorDaSessao(res),dataInicio,dataFim,areaId,areaId]);
  const animais=linhas.map(a=>({...a,id:Number(a.id),idadeMeses:a.idadeMeses===null?null:Number(a.idadeMeses),
    valorCompra:Number(a.valorCompra),valorVenda:Number(a.valorVenda),resultado:Number((Number(a.valorVenda)-Number(a.valorCompra)).toFixed(2))}));
  res.json({dataInicio,dataFim,animais,totalCompras:Number(animais.reduce((t,a)=>t+a.valorCompra,0).toFixed(2)),
    totalVendas:Number(animais.reduce((t,a)=>t+a.valorVenda,0).toFixed(2)),totalResultado:Number(animais.reduce((t,a)=>t+a.resultado,0).toFixed(2))});
}catch(erro){next(erro);}});

app.get('/api/financeiro/resultado-inscricoes',async(req,res,next)=>{try{
  const dataInicio=String(req.query.dataInicio??''),dataFim=String(req.query.dataFim??'');
  const precoKgTexto=String(req.query.precoKg??'').trim(),precoKg=precoKgTexto===''?null:Number(precoKgTexto);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(dataInicio)||!/^\d{4}-\d{2}-\d{2}$/.test(dataFim)||dataInicio>dataFim)
    return res.status(400).json({mensagem:'Informe um período válido para o resultado por inscrição'});
  if(precoKg!==null&&(!Number.isFinite(precoKg)||precoKg<=0))return res.status(400).json({mensagem:'Informe um preço estimado por kg maior que zero'});
  const produtorId=produtorDaSessao(res);
  const[areas]=await pool.query<RowDataPacket[]>(`SELECT id,nome,inscricao FROM areas WHERE produtor_id=? ORDER BY nome,inscricao`,[produtorId]);
  const[ativos]=await pool.query<RowDataPacket[]>(`SELECT area_id AS areaId,COUNT(*) AS quantidade,
    CAST(SUM(COALESCE(peso,0)) AS DOUBLE) AS pesoTotal,CAST(SUM(COALESCE(valor_compra,0)) AS DOUBLE) AS custoCompra
    FROM animais WHERE produtor_id=? AND status='ATIVO' GROUP BY area_id`,[produtorId]);
  const[vendidos]=await pool.query<RowDataPacket[]>(`SELECT v.area_id AS areaId,COUNT(va.animal_id) AS quantidade,
    CAST(SUM(COALESCE(a.valor_compra,0)) AS DOUBLE) AS custoCompra,CAST(SUM(COALESCE(a.peso,0)) AS DOUBLE) AS pesoTotal,
    CAST(SUM(v.valor_total/(SELECT COUNT(*) FROM venda_animais vx WHERE vx.venda_id=v.id)) AS DOUBLE) AS receitaVenda
    FROM vendas v JOIN venda_animais va ON va.venda_id=v.id JOIN animais a ON a.id=va.animal_id
    WHERE v.produtor_id=? AND v.status='CONCLUIDA' AND v.data_emissao BETWEEN ? AND ? GROUP BY v.area_id`,[produtorId,dataInicio,dataFim]);
  const[despesas]=await pool.query<RowDataPacket[]>(`SELECT area_id AS areaId,CAST(SUM(valor) AS DOUBLE) AS valor
    FROM lancamentos_financeiros WHERE produtor_id=? AND tipo='SAIDA' AND data_lancamento BETWEEN ? AND ? GROUP BY area_id`,[produtorId,dataInicio,dataFim]);
  const[outrasReceitas]=await pool.query<RowDataPacket[]>(`SELECT area_id AS areaId,CAST(SUM(valor) AS DOUBLE) AS valor
    FROM lancamentos_financeiros WHERE produtor_id=? AND tipo='ENTRADA' AND venda_id IS NULL AND data_lancamento BETWEEN ? AND ? GROUP BY area_id`,[produtorId,dataInicio,dataFim]);
  const porArea=<T extends RowDataPacket>(linhas:T[])=>new Map(linhas.filter(l=>l.areaId!==null).map(l=>[Number(l.areaId),l]));
  const mapaAtivos=porArea(ativos),mapaVendidos=porArea(vendidos),mapaDespesas=porArea(despesas),mapaReceitas=porArea(outrasReceitas);
  const inscricoes=areas.map(area=>{
    const ativo=mapaAtivos.get(Number(area.id)),vendido=mapaVendidos.get(Number(area.id));
    const animaisAtivos=Number(ativo?.quantidade??0),pesoAtivo=Number(ativo?.pesoTotal??0),custoAtivos=Number(ativo?.custoCompra??0);
    const animaisVendidos=Number(vendido?.quantidade??0),custoVendidos=Number(vendido?.custoCompra??0),receitaVendas=Number(vendido?.receitaVenda??0);
    const despesasOperacionais=Number(mapaDespesas.get(Number(area.id))?.valor??0),receitasOutras=Number(mapaReceitas.get(Number(area.id))?.valor??0);
    const receitaRealizada=receitaVendas+receitasOutras,resultadoRealizado=receitaRealizada-custoVendidos-despesasOperacionais;
    const valorEstoqueEstimado=precoKg===null?null:pesoAtivo*precoKg;
    const resultadoProjetado=valorEstoqueEstimado===null?null:valorEstoqueEstimado-custoAtivos;
    return{areaId:Number(area.id),areaNome:String(area.nome),inscricao:String(area.inscricao),animaisAtivos,pesoAtivo:Number(pesoAtivo.toFixed(2)),custoAtivos:Number(custoAtivos.toFixed(2)),
      custoCompraKg:pesoAtivo?Number((custoAtivos/pesoAtivo).toFixed(2)):null,animaisVendidos,custoVendidos:Number(custoVendidos.toFixed(2)),receitaVendas:Number(receitaVendas.toFixed(2)),
      receitasOutras:Number(receitasOutras.toFixed(2)),despesasOperacionais:Number(despesasOperacionais.toFixed(2)),resultadoRealizado:Number(resultadoRealizado.toFixed(2)),
      margemRealizada:receitaRealizada?Number((resultadoRealizado/receitaRealizada*100).toFixed(2)):null,valorEstoqueEstimado:valorEstoqueEstimado===null?null:Number(valorEstoqueEstimado.toFixed(2)),
      resultadoProjetado:resultadoProjetado===null?null:Number(resultadoProjetado.toFixed(2)),resultadoEconomico:resultadoProjetado===null?null:Number((resultadoRealizado+resultadoProjetado).toFixed(2))};
  }).sort((a,b)=>(b.resultadoEconomico??b.resultadoRealizado)-(a.resultadoEconomico??a.resultadoRealizado));
  const despesasSemInscricao=Number(despesas.find(l=>l.areaId===null)?.valor??0),ativosSemInscricao=ativos.find(l=>l.areaId===null);
  res.json({dataInicio,dataFim,precoKg,despesasSemInscricao:Number(despesasSemInscricao.toFixed(2)),animaisSemInscricao:Number(ativosSemInscricao?.quantidade??0),inscricoes});
}catch(erro){next(erro);}});

app.post('/api/financeiro/lancamentos', async (req, res, next) => {
  try {
    const produtorId=produtorDaSessao(res);
    const { contaBancariaId, tipo, categoria, subcategoria, descricao, fornecedorClienteId, valor, dataLancamento, dataVencimento, dataEfetivacao, areaId, pastoId, recorrente, quantidadeParcelas, vinculoGado } = req.body;
    const descricaoLancamento = tipo === 'COMPRA_GADO' ? String(descricao ?? '').trim() || 'Aquisição de gado' : String(descricao ?? '').trim();
    if (!contaBancariaId || !['ENTRADA','SAIDA','COMPRA_GADO'].includes(tipo) || !String(categoria ?? '').trim() || !String(subcategoria??'').trim() || !descricaoLancamento || !Number.isInteger(Number(fornecedorClienteId)) || !(Number(valor) > 0) || !dataLancamento || !dataVencimento) {
      return res.status(400).json({ mensagem: 'Conta, tipo, categoria, subcategoria, fornecedor/cliente, valor total, emissão e vencimento são obrigatórios; a descrição só é obrigatória quando não for compra de gado' });
    }
    {const classificacao=tipo==='ENTRADA'?'receita':'despesa';const[vinculos]=await pool.query<RowDataPacket[]>(`SELECT s.id FROM subcategorias_despesa s JOIN categorias_despesa c ON c.id=s.categoria_id WHERE c.produtor_id=? AND c.nome=? AND c.${classificacao}=TRUE AND s.nome=?`,[produtorId,String(categoria).trim(),String(subcategoria).trim()]);if(!vinculos.length)return res.status(400).json({mensagem:`Selecione uma categoria de ${classificacao} e uma subcategoria vinculada`});}
    if(dataEfetivacao&&dataEfetivacao<dataLancamento)return res.status(400).json({mensagem:'A data de pagamento ou recebimento não pode ser menor que a data de emissão'});
    await validarDataTrava(produtorId,dataLancamento);
    if (tipo === 'ENTRADA' && !areaId) return res.status(400).json({ mensagem: 'Toda receita, incluindo venda de gado, deve estar vinculada a uma área' });
    const parcelas = recorrente ? Number(quantidadeParcelas) : 1;
    if (!Number.isInteger(parcelas) || parcelas < 1 || parcelas > 120 || (parcelas > 1 && tipo === 'ENTRADA')) return res.status(400).json({ mensagem: 'Informe de 1 a 120 parcelas; recorrência é permitida somente para despesas e compras de gado' });
    const proximoMes = (data: string, meses: number) => {
      const [ano, mes, dia] = data.split('-').map(Number);
      const ultimoDia = new Date(ano, mes + meses, 0).getDate();
      const destino = new Date(ano, mes - 1 + meses, Math.min(dia, ultimoDia));
      return `${destino.getFullYear()}-${String(destino.getMonth() + 1).padStart(2, '0')}-${String(destino.getDate()).padStart(2, '0')}`;
    };
    const conexao = await pool.getConnection();
    const ids: number[] = [];
    try {
      await conexao.beginTransaction();
      const { vendaId, aquisicaoId } = await validarVinculoGado(conexao, produtorId, dataLancamento, tipo, vinculoGado);
      const[parceiros]=await conexao.query<RowDataPacket[]>(`SELECT id,nome FROM fornecedores_clientes WHERE id=? AND produtor_id=? AND ativo=TRUE AND ${tipo==='ENTRADA'?'cliente':'fornecedor'}=TRUE`,[fornecedorClienteId,produtorId]);if(!parceiros.length)throw new Error('FORNECEDOR_CLIENTE_INVALIDO');
      const[contas]=await conexao.query<RowDataPacket[]>('SELECT id FROM contas_bancarias WHERE id=? AND produtor_id=?',[contaBancariaId,produtorId]);if(!contas.length)throw new Error('CONTA_INEXISTENTE');
      if(areaId){const[areas]=await conexao.query<RowDataPacket[]>('SELECT id FROM areas WHERE id=? AND produtor_id=?',[areaId,produtorId]);if(!areas.length)throw new Error('AREA_INEXISTENTE');}
      if(pastoId){const[pastos]=await conexao.query<RowDataPacket[]>('SELECT id FROM pastos WHERE id=? AND produtor_id=?',[pastoId,produtorId]);if(!pastos.length)throw new Error('PASTO_DESTINO_INEXISTENTE');}
      for (let indice = 0; indice < parcelas; indice++) {
        const vencimento = proximoMes(dataVencimento, indice);
        const descricaoParcela = parcelas > 1 ? `${descricaoLancamento} (${indice + 1}/${parcelas})` : descricaoLancamento;
        const [resultado] = await conexao.execute<ResultSetHeader>(`INSERT INTO lancamentos_financeiros
          (produtor_id,conta_bancaria_id,tipo,categoria,subcategoria,descricao,fornecedor_cliente,fornecedor_cliente_id,valor,data_vencimento,data_efetivacao,data_lancamento,area_id,pasto_id,despesa_venda_id,despesa_aquisicao_id) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
          [produtorId,contaBancariaId,tipo,String(categoria).trim(),String(subcategoria??'').trim().slice(0,100)||null,descricaoParcela,parceiros[0].nome,fornecedorClienteId,Number(valor),vencimento,indice === 0 ? dataEfetivacao||null : null,dataLancamento,areaId||null,pastoId||null,indice === 0 ? vendaId : null,indice === 0 ? aquisicaoId : null]);
        ids.push(resultado.insertId);
      }
      await conexao.commit();
    } catch (erro) { await conexao.rollback(); throw erro; } finally { conexao.release(); }
    res.status(201).json({ id: ids[0], ids, quantidade: ids.length });
  } catch (erro) { next(erro); }
});

app.put('/api/financeiro/lancamentos/:id', async (req, res, next) => {
  try {
    const { contaBancariaId, tipo, categoria, subcategoria, descricao, fornecedorClienteId, valor, dataLancamento, dataVencimento, dataEfetivacao, areaId, pastoId, vinculoGado } = req.body;
    const produtorId=produtorDaSessao(res);
    const descricaoLancamento = tipo === 'COMPRA_GADO' ? String(descricao ?? '').trim() || 'Aquisição de gado' : String(descricao ?? '').trim();
    if (!contaBancariaId || !['ENTRADA','SAIDA','COMPRA_GADO'].includes(tipo) || !String(categoria ?? '').trim() || !String(subcategoria??'').trim() || !descricaoLancamento || !Number.isInteger(Number(fornecedorClienteId)) || !(Number(valor) > 0) || !dataVencimento) return res.status(400).json({ mensagem: 'Conta, tipo, categoria, subcategoria, fornecedor/cliente, valor total e vencimento são obrigatórios; a descrição só é obrigatória quando não for compra de gado' });
    {const classificacao=tipo==='ENTRADA'?'receita':'despesa';const[vinculos]=await pool.query<RowDataPacket[]>(`SELECT s.id FROM subcategorias_despesa s JOIN categorias_despesa c ON c.id=s.categoria_id WHERE c.produtor_id=? AND c.nome=? AND c.${classificacao}=TRUE AND s.nome=?`,[produtorId,String(categoria).trim(),String(subcategoria).trim()]);if(!vinculos.length)return res.status(400).json({mensagem:`Selecione uma categoria de ${classificacao} e uma subcategoria vinculada`});}
    if (tipo === 'ENTRADA' && !areaId) return res.status(400).json({ mensagem: 'Toda receita, incluindo venda de gado, deve estar vinculada a uma área' });
    const conexao = await pool.getConnection();
    try {
      await conexao.beginTransaction();
      const [atuais] = await conexao.execute<RowDataPacket[]>(`SELECT data_lancamento AS dataLancamento, venda_id AS vendaId,
        despesa_venda_id AS despesaVendaId, despesa_aquisicao_id AS despesaAquisicaoId
        FROM lancamentos_financeiros WHERE id=? AND produtor_id=? FOR UPDATE`, [req.params.id, produtorId]);
      const atual = atuais[0];
      if (!atual) {
        await conexao.rollback();
        return res.status(404).json({ mensagem: 'Lançamento financeiro não encontrado' });
      }
      let dataOriginal = atual.dataLancamento;
      if (atual.vendaId) {
        const [vendas] = await conexao.execute<RowDataPacket[]>('SELECT data_emissao AS dataEmissao FROM vendas WHERE id=? AND produtor_id=?', [atual.vendaId, produtorId]);
        dataOriginal = vendas[0]?.dataEmissao ?? dataOriginal;
      }
      const emissao = String(dataLancamento || dataOriginal);
      if (dataEfetivacao && dataEfetivacao < emissao) {
        await conexao.rollback();
        return res.status(400).json({ mensagem: 'A data de pagamento ou recebimento não pode ser menor que a data de emissão' });
      }
      await validarDataTrava(produtorId, dataOriginal, conexao);
      const vinculoAtual = atual.despesaVendaId ? { tipo: 'VENDA', id: Number(atual.despesaVendaId) }
        : atual.despesaAquisicaoId ? { tipo: 'COMPRA', id: Number(atual.despesaAquisicaoId) } : null;
      if (tipo !== 'SAIDA' && vinculoAtual && vinculoGado !== null) {
        await conexao.rollback();
        return res.status(409).json({ mensagem: 'Remova o vínculo com o gado antes de mudar o tipo da despesa.' });
      }
      const alterarVinculo = vinculoGado !== undefined;
      if (vinculoAtual && !alterarVinculo && emissao !== atual.dataLancamento) {
        await validarVinculoGado(conexao, produtorId, emissao, tipo, vinculoAtual);
      }
      const { vendaId, aquisicaoId } = await validarVinculoGado(conexao, produtorId, emissao, tipo, vinculoGado);
      await validarReferencias(conexao, produtorId, Number(contaBancariaId), areaId ? Number(areaId) : null, pastoId ? Number(pastoId) : null);
      const [parceiros] = await conexao.query<RowDataPacket[]>(`SELECT nome FROM fornecedores_clientes WHERE id=? AND produtor_id=? AND ativo=TRUE AND ${tipo==='ENTRADA'?'cliente':'fornecedor'}=TRUE`, [fornecedorClienteId, produtorId]);
      if (!parceiros.length) throw new Error('FORNECEDOR_CLIENTE_INVALIDO');
      await conexao.execute(`UPDATE lancamentos_financeiros SET conta_bancaria_id=?,tipo=?,categoria=?,subcategoria=?,descricao=?,fornecedor_cliente=?,fornecedor_cliente_id=?,valor=?,data_lancamento=?,data_vencimento=?,data_efetivacao=?,area_id=?,pasto_id=?,
        despesa_venda_id=IF(?, ?, despesa_venda_id), despesa_aquisicao_id=IF(?, ?, despesa_aquisicao_id) WHERE id=? AND produtor_id=?`,
        [contaBancariaId,tipo,String(categoria).trim(),String(subcategoria??'').trim().slice(0,100)||null,descricaoLancamento,parceiros[0].nome,fornecedorClienteId,Number(valor),emissao,dataVencimento,dataEfetivacao||null,areaId||null,pastoId||null,alterarVinculo,vendaId,alterarVinculo,aquisicaoId,req.params.id,produtorId]);
      await conexao.commit();
    } catch (erro) { await conexao.rollback(); throw erro; } finally { conexao.release(); }
    res.json({ id: Number(req.params.id) });
  } catch (erro) { next(erro); }
});

app.delete('/api/financeiro/lancamentos/:id', async (req, res, next) => {
  try {
    const produtorId=produtorDaSessao(res);const[atuais]=await pool.query<RowDataPacket[]>(`SELECT DATE_FORMAT(data_lancamento,'%Y-%m-%d') AS dataLancamento FROM lancamentos_financeiros WHERE id=? AND produtor_id=?`,[req.params.id,produtorId]);
    if(!atuais[0])return res.status(404).json({mensagem:'Lançamento financeiro não encontrado'});
    await validarDataTrava(Number(res.locals.sessao.produtorId),String(atuais[0].dataLancamento));
    const [resultado] = await pool.execute<ResultSetHeader>('DELETE FROM lancamentos_financeiros WHERE id = ? AND produtor_id=?', [req.params.id,produtorId]);
    if (!resultado.affectedRows) return res.status(404).json({ mensagem: 'Lançamento financeiro não encontrado' });
    res.status(204).send();
  } catch (erro) { next(erro); }
});

app.get('/api/financeiro/custos-localizacao', async (_req, res, next) => {
  try {
    const [linhas] = await pool.query<RowDataPacket[]>(`SELECT ar.id AS areaId,ar.nome AS areaNome,ar.inscricao,
      p.id AS pastoId,p.nome AS pastoNome,CAST(SUM(l.valor) AS DOUBLE) AS custo
      FROM lancamentos_financeiros l JOIN areas ar ON ar.id=l.area_id LEFT JOIN pastos p ON p.id=l.pasto_id
      WHERE l.produtor_id=? AND l.tipo IN ('SAIDA','COMPRA_GADO') GROUP BY ar.id,p.id ORDER BY ar.nome,p.nome`,[produtorDaSessao(res)]);
    res.json(linhas);
  } catch (erro) { next(erro); }
});

app.get('/api/financeiro/fluxo-caixa', async (_req, res, next) => {
  try {
    const [linhas] = await pool.query<RowDataPacket[]>(`SELECT id,tipo,fornecedor,
      DATE_FORMAT(data_vencimento,'%Y-%m-%d') AS dataVencimento,CAST(valor AS DOUBLE) AS valor
      FROM titulos_financeiros WHERE produtor_id=? ORDER BY data_vencimento,id`,[produtorDaSessao(res)]);
    res.json(linhas);
  } catch (erro) { next(erro); }
});

app.post('/api/financeiro/fluxo-caixa', async (req, res, next) => {
  try {
    const { tipo, fornecedor, dataVencimento, valor } = req.body;
    if (!['RECEBER','PAGAR'].includes(tipo) || !String(fornecedor ?? '').trim() || !dataVencimento || !(Number(valor) > 0)) {
      return res.status(400).json({ mensagem: 'Tipo, fornecedor, data de vencimento e valor são obrigatórios' });
    }
    await validarDataTrava(Number(res.locals.sessao.produtorId),dataVencimento);
    const [resultado] = await pool.execute<ResultSetHeader>(`INSERT INTO titulos_financeiros
      (produtor_id,tipo,fornecedor,data_vencimento,valor) VALUES (?,?,?,?,?)`, [produtorDaSessao(res),tipo,String(fornecedor).trim(),dataVencimento,Number(valor)]);
    res.status(201).json({ id: resultado.insertId });
  } catch (erro) { next(erro); }
});

app.use((erro: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (erro instanceof ZodError) {
    return res.status(400).json({ mensagem: 'Dados inválidos', erros: erro.flatten().fieldErrors });
  }
  const mysqlErro = erro as { code?: string };
  if (erro instanceof Error && erro.message === 'VENDA_SEM_DADOS_FINANCEIROS') {
    return res.status(400).json({ mensagem: 'Informe o valor da venda e a conta bancária de recebimento' });
  }
  if(erro instanceof Error&&erro.message==='SMTP_NAO_CONFIGURADO')return res.status(503).json({mensagem:'O envio de e-mail ainda não foi configurado no servidor.'});
  if (erro instanceof Error && erro.message === 'PASTO_DESTINO_INEXISTENTE') {
    return res.status(404).json({ mensagem: 'Pasto de destino não encontrado' });
  }
  if(erro instanceof Error&&erro.message==='PASTO_ORIGEM_INEXISTENTE')return res.status(404).json({mensagem:'Pasto original não encontrado'});
  if(erro instanceof Error&&erro.message==='AREA_INEXISTENTE')return res.status(404).json({mensagem:'Área não encontrada para este cliente'});
  if(erro instanceof Error&&erro.message==='CONTA_INEXISTENTE')return res.status(404).json({mensagem:'Conta bancária não encontrada para este cliente'});
  if(erro instanceof Error&&erro.message==='FORNECEDOR_CLIENTE_INVALIDO')return res.status(400).json({mensagem:'Selecione um cliente ativo para a receita ou um fornecedor ativo para a despesa'});
  if (erro instanceof Error && erro.message === 'VINCULO_GADO_INVALIDO') return res.status(400).json({ mensagem: 'Selecione uma compra ou venda válida para a despesa.' });
  if (erro instanceof Error && erro.message === 'VINCULO_GADO_DATA_INVALIDA') return res.status(400).json({ mensagem: 'O movimento deve pertencer ao produtor e ter a mesma data de emissão da despesa.' });
  if (erro instanceof Error && erro.message === 'ANIMAIS_TRANSFERENCIA_INVALIDOS') {
    return res.status(400).json({ mensagem: 'Um ou mais animais não existem ou não estão ativos' });
  }
  if (erro instanceof Error && erro.message === 'NOTA_FISCAL_DUPLICADA') {
    return res.status(409).json({ mensagem: 'Esta nota fiscal já foi lançada anteriormente' });
  }
  if (erro instanceof Error && erro.message === 'LOTE_INCOMPLETO') return res.status(404).json({ mensagem: 'Um ou mais animais do lote não foram encontrados' });
  if (erro instanceof Error && erro.message === 'BRINCO_DUPLICADO') return res.status(409).json({ mensagem: 'O prefixo e a numeração informados geram um brinco que já está cadastrado' });
  if (erro instanceof Error && erro.message === 'VENDA_DADOS_INVALIDOS') return res.status(400).json({ mensagem: 'Informe inscrição, nota fiscal, comprador, documento, data de emissão e ao menos um animal' });
  if (erro instanceof Error && erro.message === 'VENDA_FINANCEIRO_INCOMPLETO') return res.status(400).json({ mensagem: 'Confira o valor, o vencimento, a quantidade de parcelas e a conta bancária informados' });
  if (erro instanceof Error && erro.message === 'VENDA_ANIMAIS_INVALIDOS') return res.status(400).json({ mensagem: 'Os animais devem estar ativos, disponíveis e pertencer à inscrição selecionada' });
  if (erro instanceof Error && erro.message === 'VENDA_QUANTIDADE_DIVERGENTE') return res.status(400).json({ mensagem: 'A quantidade de animais da nota fiscal deve ser igual à quantidade de brincos selecionados para baixa' });
  if (erro instanceof Error && erro.message === 'VENDA_JA_RECEBIDA') return res.status(409).json({ mensagem: 'A venda possui parcela recebida; ajuste o recebimento no Financeiro' });
  if(erro instanceof Error&&erro.message.startsWith('PERIODO_TRAVADO:'))return res.status(423).json({mensagem:`O período financeiro está travado até ${erro.message.split(':')[1]}. Não é permitido incluir, alterar ou excluir movimentações nessa data ou anteriormente.`});
  if (mysqlErro.code === 'ER_DUP_ENTRY') {
    const detalhe=String((erro as {sqlMessage?:string}).sqlMessage??'');
    if(detalhe.includes('uq_pesagem_animal_data')) return res.status(409).json({ mensagem: 'Este animal já possui uma pesagem registrada nesta data' });
    if(detalhe.includes('uq_venda_nota_inscricao')) return res.status(409).json({ mensagem: 'Esta nota fiscal já foi usada em uma venda nesta inscrição' });
    if(detalhe.includes('uq_animal_vendido')) return res.status(409).json({ mensagem: 'Um dos animais selecionados já está vinculado a outra venda' });
    return res.status(409).json({ mensagem: 'Já existe um registro com esses dados' });
  }
  console.error(erro);
  res.status(500).json({ mensagem: 'Erro interno do servidor' });
});

const porta = Number(process.env.PORT ?? 3000);
app.listen(porta, () => console.log(`API AgroSys disponível na porta ${porta}`));
