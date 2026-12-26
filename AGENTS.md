# AGENTS.md — AuditaGEO Landing Page

Guia enxuto de contexto para agentes de IA e desenvolvedores trabalhando nesta landing page estática.

## O que é o projeto
Landing page estática (HTML5 + CSS3 + JS Vanilla, zero build step) hospedada na **Vercel** (`https://auditageo-landing.vercel.app/`) para o **AuditaGEO** (`https://auditageo-njr5cx3ggx3ha8xzvnmahz.streamlit.app/`).

## Estrutura principal
- `index.html` — página principal PT-BR com SEO/GEO técnico (`SoftwareApplication` + `FAQPage` JSON-LD), mockup interativo, FAQ (7 perguntas) e modais.
- `termos.html` e `privacidade.html` — páginas legais dedicadas (URLs diretas para gateways de pagamento, LGPD e indexação).
- `styles.css` — design system dark analítico mobile-first (incluindo classes `.bar-w-*` para barras do Hero sem estilos inline).
- `script.js` — abas ARIA com teclado (`ArrowLeft`/`ArrowRight`/`Home`/`End`), FAQ accordion, menu mobile, modais com focus trap + `inert`, e formulário WhatsApp (`COMMERCIAL_WHATSAPP = "5518991917506"` encapsulado na IIFE com `cleanField`).
- `vercel.json` — cabeçalhos HTTP de segurança (`Content-Security-Policy` estrita **sem `'unsafe-inline'`**, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`).

## Regras invioláveis
1. **Nunca** adicionar `style="..."` inline no HTML nem `.style.` em `script.js` — a CSP em `vercel.json` bloqueia `'unsafe-inline'`.
2. **Nunca** usar `innerHTML`, `outerHTML`, `eval` ou `document.write` em `script.js` (somente `textContent`/`createElement`).
3. Preservar `rel="noopener noreferrer"` em todos os links `target="_blank"`.
4. Ao alterar FAQ ou verticais em `index.html`, manter paridade exata entre o HTML visível e o JSON-LD `FAQPage`, validando o JSON antes de commitar.
5. Ao adicionar qualquer ferramenta de analytics (ex.: Microsoft Clarity ou PostHog), liberar **apenas** o domínio exato na CSP de `vercel.json`.
