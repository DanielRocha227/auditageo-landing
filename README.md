# AuditaGEO — Landing Page Oficial

Landing page estática, mobile-first e sem dependências de build para o **AuditaGEO** — ferramenta web de auditoria de visibilidade de marca em respostas de IA (GEO — Generative Engine Optimization & YMYL) para qualquer mercado.

## Estrutura do Projeto

- `index.html` — Estrutura semântica B2B SaaS em PT-BR com SEO/GEO técnico (`SoftwareApplication` + `FAQPage` JSON-LD), Open Graph, mockup interativo de 2 abas no Hero, faixa de prova metodológica, PAS, "Para quem é", tabela comparativa responsiva, fluxo em 3 passos, CTA intermediário, entregas universais, privacidade LGPD/BYOK, FAQ (7 perguntas) e modais legais.
- `styles.css` — Design system dark analítico (`#090D16`, `#0D1320`, `#111827`, `#FFFFFF`, `#376CFF`, `#38BDF8`, `#10B981`), responsivo para Mobile, Tablet e Desktop.
- `script.js` — Abas interativas acessíveis do mockup no Hero, menu mobile, FAQ accordion e modais de Termos de Uso e Política de Privacidade com suporte à tecla `Esc`.
- `favicon.svg` — Ícone vetorial com a identidade do AuditaGEO.
- `og-image.png` — Imagem Open Graph `1200×630` para cards na ListaMRR, LinkedIn e WhatsApp.
- `robots.txt` — Diretivas de indexação para mecanismos de busca.
- `vercel.json` — Cabeçalhos HTTP de segurança (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).

## Deploy Instantâneo na Vercel

Por ser um site estático puro (HTML5 + CSS3 + JS Vanilla), não é necessário nenhum passo de build:

1. Importe este repositório na [Vercel](https://vercel.com/new).
2. Mantenha **Framework Preset** como `Other` e deixe **Build Command** e **Output Directory** em branco (raiz do projeto).
3. Clique em **Deploy**.

## Preview Local

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000` no navegador.
