# AgroSys

Sistema de cadastro de animais com Angular, TypeScript, Express e MySQL.

## Preparação

1. Crie o banco executando `database/schema.sql` no MySQL.
2. Edite `backend/.env` e informe os dados do MySQL. O arquivo já vem configurado para um MySQL local, usuário `root` sem senha.
3. Instale as dependências com `npm.cmd run install:all`.

## Desenvolvimento

Para iniciar o front-end e o back-end juntos, execute:

```powershell
npm.cmd run dev
```

Abra `http://localhost:4200`. A API fica em `http://localhost:3000/api`.

## Banco compartilhado multi-cliente

O cliente do sistema é representado por `produtores`. Usuários podem pertencer a um ou mais produtores por meio de `produtor_usuarios`; quando houver mais de um vínculo, o login solicita a seleção do cliente. Todas as entidades operacionais são isoladas pelo `produtor_id` armazenado na sessão.

Para atualizar uma instalação anterior, faça backup e execute uma única vez `database/multi-tenant.sql`. A migração atribui os dados existentes ao primeiro produtor ativo cadastrado. Novas instalações devem aplicar `database/schema.sql` e, em seguida, `database/multi-tenant.sql` enquanto o schema-base não for consolidado.

## Implantação com Docker

A publicação em produção utiliza containers separados para frontend e API e pode acessar um MySQL instalado diretamente na máquina hospedeira. Consulte [IMPLANTACAO_DOCKER.md](IMPLANTACAO_DOCKER.md).

## Funcionalidades

- Cadastro e edição de animais
- Listagem com busca por brinco, nome ou raça
- Exclusão com confirmação
- Validação no formulário e na API
- Indicadores de total, machos e fêmeas
# Padrão de validação ao salvar

Todo formulário novo deve impedir o envio de dados inválidos e sempre apresentar ao usuário o motivo pelo qual não foi possível salvar. A mensagem deve identificar os campos pendentes ou inválidos. Erros retornados pela API também devem ser exibidos em linguagem clara, preservando os detalhes de validação enviados pelo backend. Nenhuma ação de salvar pode falhar silenciosamente.
