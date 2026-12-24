# AuditaGEO — Landing Page Oficial

Landing page estática, mobile-first e sem dependências de build para o **AuditaGEO** — ferramenta web de auditoria de visibilidade de marca em respostas de IA (GEO — Generative Engine Optimization & YMYL).

## Estrutura do Projeto

- `index.html` — Estrutura semântica em PT-BR, SEO, Open Graph, mockup visual do painel, seções de conversão ("Para quem é", fluxo em 3 passos, entregas, privacidade LGPD/BYOK), FAQ e modais legais.
- `styles.css` — Design system dark analítico B2B (`#090D16`, `#0D1320`, `#111827`, `#FFFFFF`, `#376CFF`, `#38BDF8`, `#10B981`), responsivo para Mobile, Tablet e Desktop.
- `script.js` — Menu mobile acessível, FAQ accordion e modais de Termos de Uso e Política de Privacidade com fechamento via tecla `Esc`.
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
