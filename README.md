# AuditaGEO — Landing Page Oficial

Landing page estática, mobile-first e sem dependências de build para o **AuditaGEO** — ferramenta web de auditoria de visibilidade de marca em respostas de IA (GEO — Generative Engine Optimization & segurança YMYL) para lojas virtuais, PMEs, agências e qualquer mercado.

Inclui acesso em 1 clique à **Demo Pronta de Plataformas de E-commerce PME (`Nuvemshop` vs. `Shopify`, `Tray`, `Yampi` e `Bagy`)** via `/?demo=1` sem cadastro e sem cartão, além de fluxo de pedido de diagnóstico via WhatsApp.

## Estrutura do Projeto

- `index.html` — Página principal em PT-BR com SEO/GEO técnico (`canonical`, Open Graph com URLs absolutas, `SoftwareApplication` + `FAQPage` JSON-LD com paridade 100% em relação ao FAQ visível), mockup interativo de 2 abas no Hero (`Nuvemshop` vs. `Shopify`, `Tray`, `Yampi`), faixa de prova metodológica, PAS, "Para quem é", tabela comparativa responsiva, fluxo em 3 passos, Split Card de 2 caminhos (BYOK vs. Diagnóstico Pronto), entregas, privacidade LGPD/BYOK (com ressalva transparente Free Tier `LLM Pura` vs. Tier 1 `Search Grounding`), FAQ (7 perguntas), mini-formulário inline de diagnóstico, barra sticky mobile e modais acessíveis.
- `termos.html` — Página dedicada de Termos de Uso (com `skip-link` e identidade visual `.brand-mark`).
- `privacidade.html` — Página dedicada de Política de Privacidade e LGPD (com `skip-link` e identidade visual `.brand-mark`).
- `styles.css` — Design system dark analítico (`#090D16`, `#0D1320`, `#111827`, `#FFFFFF`, `#376CFF`, `#38BDF8`, `#10B981`), mobile-first, zero estilos inline (incluindo classes `.bar-w-*` para barras do Hero e `.mobile-sticky-bar` com `safe-area-inset-bottom`).
- `script.js` — Abas ARIA acessíveis com teclado, menu mobile, FAQ accordion, modais com focus trap + `inert`, formulários de diagnóstico (`#form-diagnostico` com 4 perfis + campo concorrente e `#form-inline-diag`) com sanitização `cleanField` e fallback seguro sem `innerHTML`/`.style.`, e `IntersectionObserver` para a barra sticky mobile.
- `favicon.svg` — Ícone vetorial com a identidade do AuditaGEO.
- `og-image.png` — Imagem Open Graph `1200×630` alinhada à Demo de E-commerce PME (`Shopify`, `Tray`, `Nuvemshop`, `Yampi`) para ListaMRR, LinkedIn e WhatsApp.
- `robots.txt` — Diretivas de indexação para mecanismos de busca.
- `vercel.json` — Cabeçalhos HTTP de segurança com **CSP estrita sem `'unsafe-inline'`**, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` e `Cross-Origin-Opener-Policy: same-origin`.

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
