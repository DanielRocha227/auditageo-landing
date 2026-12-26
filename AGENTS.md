# AGENTS.md — AuditaGEO Landing Page

Guia enxuto de contexto para agentes de IA e desenvolvedores trabalhando nesta landing page estática.

## O que é o projeto
Landing page estática (HTML5 + CSS3 + JS Vanilla, zero build step) hospedada na **Vercel** (`https://auditageo-landing.vercel.app/`) para o **AuditaGEO** (`https://auditageo-njr5cx3ggx3ha8xzvnmahz.streamlit.app/?demo=1`), destacando a **Demo Pronta em 1 Clique de Plataformas de E-commerce PME (`Nuvemshop` vs. `Shopify`, `Tray`, `Yampi` e `Bagy`)** voltada para lojas virtuais, PMEs e agências.

## Estrutura principal
- `index.html` — página principal PT-BR com SEO/GEO técnico (`canonical`, `og:url`, `og:image`/`twitter:image` absolutos, `SoftwareApplication` + `FAQPage` JSON-LD), mockup interativo (`Nuvemshop` vs. `Shopify`, `Tray`, `Yampi`), Split Card de 2 caminhos (BYOK vs. Diagnóstico Pronto), FAQ (7 perguntas), mini-formulário inline (`#form-inline-diag`), barra sticky mobile (`#mobile-sticky-bar`) e modais.
- `termos.html` e `privacidade.html` — páginas legais dedicadas com `<a class="skip-link" href="#conteudo-legal">` e logotipo `.brand-mark` (URLs diretas para gateways de pagamento, LGPD e indexação).
- `styles.css` — design system dark analítico mobile-first (incluindo classes `.bar-w-*` para barras do Hero, `.mid-cta-split`, `.inline-diag-form`, `.mobile-sticky-bar` com `safe-area-inset-bottom`, `.legal-card` usando `--bg-card`/`--font-display`, e alvos táteis `44×44px`).
- `script.js` — abas ARIA com teclado (`ArrowLeft`/`ArrowRight`/`Home`/`End`), FAQ accordion, menu mobile, modais com focus trap + `inert`, formulários WhatsApp (`#form-diagnostico` com 4 perfis + `#diag-concorrente` e `#form-inline-diag`, ambos usando `COMMERCIAL_WHATSAPP = "5518991917506"` encapsulado na IIFE, `cleanField` e fallback seguro), e `IntersectionObserver` controlando `.is-visible` na `#mobile-sticky-bar`.
- `og-image.png` — imagem Open Graph `1200×630` alinhada à Demo de E-commerce PME (`Shopify`, `Tray`, `Nuvemshop`, `Yampi`).
- `vercel.json` — cabeçalhos HTTP de segurança (`Content-Security-Policy` estrita **sem `'unsafe-inline'`**, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`).

## Regras invioláveis
1. **Nunca** adicionar `style="..."` inline no HTML (`index.html`, `termos.html`, `privacidade.html`) nem `.style.` em `script.js` — a CSP em `vercel.json` bloqueia `'unsafe-inline'`.
2. **Nunca** usar `innerHTML`, `outerHTML`, `eval` ou `document.write` em `script.js` (somente `textContent`/`createElement`).
3. Preservar `rel="noopener noreferrer"` em todos os links `target="_blank"`.
4. Preservar a ressalva transparente **Free Tier (`LLM Pura`) vs. Tier 1 (`Search Grounding`)** em todas as menções ao Modo API Real (BYOK).
5. Ao alterar FAQ ou verticais em `index.html`, manter **100% de paridade exata** entre o HTML visível de `#faq` e o JSON-LD `FAQPage`, validando o JSON antes de commitar.
6. Ao adicionar qualquer ferramenta de analytics (ex.: Microsoft Clarity ou PostHog), liberar **apenas** o domínio exato na CSP de `vercel.json`.
