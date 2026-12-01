# Deploy na Hostgator

Guia inicial para hospedagem compartilhada com cPanel. Os nomes dos menus podem variar conforme o plano; revisar este guia no primeiro deploy.

## 1. Antes do primeiro deploy

1. Ter um plano de hospedagem ativo e o domínio.
2. Se o domínio foi registrado fora da Hostgator (ex.: Registro.br), apontar os servidores DNS para os informados no e-mail de boas-vindas. A propagação pode levar algumas horas. Se houver e-mail no domínio, conferir os registros MX antes de mudar o DNS.
3. Entrar no Portal do Cliente da Hostgator e abrir o cPanel.
4. No cPanel, conferir o SSL (**SSL/TLS Status**) e ativar o certificado se necessário. Sem SSL válido, o redirecionamento para HTTPS do `.htaccess` gera aviso de segurança no navegador.

## 2. Gerar o site

```bash
npm install
npm run build
npm run preview   # conferir antes de enviar
```

## 3. Enviar os arquivos

Enviar **o conteúdo** de `dist/` (não a pasta em si) para `public_html`. Para um domínio adicional, usar a pasta raiz configurada para ele.

### Opção A: Gerenciador de Arquivos (mais simples)
1. Compactar o conteúdo de `dist/` em um `.zip`, incluindo o `.htaccess`.
2. cPanel → **Gerenciador de Arquivos** → `public_html`.
3. Em **Configurações**, marcar **Mostrar arquivos ocultos**.
4. Fazer backup do que já existir.
5. Enviar o `.zip`, extrair e apagar o `.zip`.

### Opção B: FTP (ex.: FileZilla)
1. cPanel → **Contas de FTP** → criar uma conta.
2. Conectar usando FTPS (FTP com TLS explícito), com o host, usuário e senha da conta.
3. Enviar o conteúdo de `dist/` para a pasta do site.

Nunca salvar senhas no repositório.

## 4. Conferir

- [ ] `https://seudominio.com.br` abre com cadeado
- [ ] `http://` redireciona para `https://`
- [ ] `www.` redireciona para o endereço sem `www` (o certificado precisa cobrir os dois)
- [ ] Um endereço inexistente mostra a página 404 do site
- [ ] Mapa, botão "Como chegar", WhatsApp e Instagram funcionam
- [ ] Imagens, favicon e estilos carregam
- [ ] Layout correto no celular

## Problemas comuns

| Sintoma | Verificar |
|---|---|
| Aparece página padrão da Hostgator | Arquivos na pasta errada ou página padrão (`default.html`/`index.php`) ainda presente |
| Página sem estilo / erro 404 em `assets/` | A pasta `assets/` foi enviada junto? |
| Erro 500 | Sintaxe do `.htaccess` |
| Aviso de certificado | SSL ainda não emitido ou DNS não propagado |
| Mudança não aparece | Cache do navegador; testar em aba anônima |
