# DROP
Base inicial de loja híbrida. Não está pronta para vendas diretas.

## Ativação
1. Criar projeto Supabase dedicado, executar supabase/schema.sql e verificar RLS.
2. Criar usuário administrativo em Auth e inserir seu UUID em drop_admins pelo SQL editor. Nunca conceder administração por metadados editáveis.
3. Preencher config.js com URL e chave publicável do projeto (nunca chave secreta).
4. Publicar os arquivos estáticos em hospedagem comercial adequada; GitHub Pages não deve ser usado para operar uma loja comercial.
5. Testar acesso anônimo, cliente não autorizado, admin, publicação e links externos.

## Pendências de produção
Checkout server-side, webhooks assinados, pedidos, estoque transacional, Pix/cartão, frete, rastreamento, fornecedores, CSV/API, métricas, marketing, políticas comerciais e privacidade, hospedagem e testes de ponta a ponta. Nenhuma cobrança está habilitada. O catálogo inicia vazio; não há produtos fictícios.
