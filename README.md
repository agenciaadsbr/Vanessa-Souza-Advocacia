# Site Vanessa Souza Advocacia — Direito Digital e Tecnologia

Site estático (HTML/CSS/JS puro, sem build) publicado na Vercel. Mesmo padrão das demais LPs ADS BR.

| Rota | Arquivo | O que faz |
|---|---|---|
| `/` | `index.html` | Home institucional. Registra 1 visita por carregamento e salva o lead do formulário (nome + WhatsApp) |
| `/redirect` | `redirect.html` | Página de obrigado. Dispara o evento `Lead` do Pixel (se configurado) e abre o WhatsApp após 4 s |
| `/golpes-online` | `golpes-online.html` | LP de Golpes online (Google/Meta). Grava visitas e leads com `site = vanessa-souza-golpes` e `servico = Golpes online` |
- `/golpes-obrigado`: página de obrigado (redirect) da LP de golpes
- `/recuperacao-de-contas`: LP de recuperação de contas (leads como `vanessa-souza-contas`)
- `/contas-obrigado`: página de obrigado (redirect) da LP de contas
| `/dashboard` | `dashboard.html` | Painel de leads com login (Supabase Auth + RLS) |

## Configuração — edite só `assets/js/config.js`

- `WHATSAPP_NUMBER` — **pendente** (a cliente vai enviar). Vazio = a /redirect só confirma o recebimento, sem abrir o WhatsApp.
- `META_PIXEL_ID` — opcional. Com ele preenchido, o site envia `PageView` e a /redirect envia `Lead`.
- `SITE` (`vanessa-souza`), `SUPABASE_URL` e `SUPABASE_ANON_KEY` apontam para o projeto **ADS BR CLIENTES** (`qxhnjzyhtllmtdrcyygi`). A anon key é pública por natureza: o RLS só deixa o público **inserir** em `lp_visits`/`lp_leads`; ler exige login.

## Dados (Supabase)

- Tabelas: `lp_visits` (site, path, referrer) e `lp_leads` (site, nome, whatsapp, origem).
- O formulário só vai para `/redirect` depois que o Supabase confirma a gravação do lead.
- `origem` do lead: `utm_source / utm_medium / utm_campaign` → `meta` (fbclid) → `google` (gclid) → domínio de referência → `direto`.
- Login do painel: usuário `Admin` (mapeado para `admin@vanessa-souza.adsbr.internal`, com acesso só ao site `vanessa-souza` via `lp_acessos`). A senha não fica neste repositório.

## Imagens

`assets/img/*.webp` são fotos reais de banco de imagens (Freepik/Magnific, licença do plano da ADS BR); nenhuma representa a Dra. Vanessa. Versões `-m.webp` (1200 px) são servidas no celular via `srcset`. Logo: versão vetorizada com "ADVOCACIA" (pendente de aprovação da cliente).

Conteúdo em conformidade com o Provimento 205/2021 da OAB: sem promessa de resultado, sem depoimentos e sem casos concretos.
- `/tributacao-em-tecnologia`: LP de diagnóstico jurídico e tributário (leads como `vanessa-souza-tributacao`); obrigado em `/tributacao-obrigado`
- `/cyberstalking`: LP de cyberstalking (leads como `vanessa-souza-cyberstalking`); obrigado em `/cyberstalking-obrigado`
- `/crimes-financeiros`: LP de crimes financeiros (leads como `vanessa-souza-financeiros`); obrigado em `/crimes-financeiros-obrigado`
