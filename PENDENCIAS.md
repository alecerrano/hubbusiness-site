# PENDENCIAS — HUB BUSINESS Site Completo
> Gerado automaticamente pelo agente de cleanup Sprint 4 · 2026-04-13
> Atualizado na Fase 7 (fix de auditoria) · 2026-04-14
> Este arquivo NÃO entra no build (está na raiz, fora de src/).

Catalogação dos placeholders e dados pendentes de confirmação
que AINDA dependem de input do cliente. Itens marcados `[FIXED]`
foram resolvidos na Fase 7 de correção de auditoria.

---

## CRÍTICO — Bloqueia funcionalidade em produção

| # | Arquivo | Placeholder | O que confirmar com quem |
|---|---------|-------------|--------------------------|
| 1 | `src/pages/contato.astro` | `FORM_ID_PLACEHOLDER` | ID real do Formspree — criar conta em formspree.io e substituir |
| 2 | `src/pages/privacidade.astro` | `[e-mail DPO — pendente]` | E-mail do encarregado LGPD — confirmar com Thalles |

---

## ALTO — Afeta credibilidade / indexação local

| # | Arquivo | Placeholder | O que confirmar |
|---|---------|-------------|-----------------|
| 4 | `src/pages/mentores.astro` | Bio + foto dos 9 mentores | Biografias e fotos dos mentores (inclui convidados) |

---

## MÉDIO — Afeta conteúdo editorial e provas sociais

| # | Arquivo | Placeholder | O que confirmar |
|---|---------|-------------|-----------------|
| 5 | `src/pages/index.astro` + `cases.astro` | `authorName="Juliano"` sem sobrenome | Nome completo do aluno "Juliano" — confirmar autorização |
| 6 | `src/pages/produtos/coletanea.astro` | Link Hotmart real | URL definitiva do produto na Hotmart |
| 7 | Múltiplas páginas | `60+` empresas implementadas | Número exato e data de atualização do dado |
| 8 | Múltiplas páginas | `12 DE MAIO DE 2026` etc. | Datas das próximas turmas (ciclo) |

---

## Assets pendentes (dependem de design/cliente)

| # | Pasta | Arquivos esperados |
|---|-------|--------------------|
| 9 | `public/images/mentores/` | 9 fotos reais dos mentores |
| 10 | `public/` | `og-default.jpg` — imagem OG final 1200×630 (temporário: `og-default.svg` placeholder) |

---

## ✅ FIXED na Fase 8 (2026-04-14)

- `[FIXED]` **Endereço completo** — todas as variações de "Metropolitan Business · 23º andar" substituídas por endereço oficial: `Av. Jamel Cecilio, 2690 · Ed. Metropolitan Torre Tokyo · Sala 1107 · Jardim Goiás · Goiânia/GO · CEP 74810-100` em todas as páginas (.astro), JSON-LD (postalCode 74810-100) e i18n (pt-BR + en).

## ✅ FIXED na Fase 7 (2026-04-14)

- `[FIXED]` **HeroBlock.astro** — tokens inexistentes `--space-11` / `--space-13` substituídos por `--space-10` / `--space-12`.
- `[FIXED]` **BaseHead.astro** — JSON-LD Organization duplicado removido (permanece apenas no `index.astro`).
- `[FIXED]` **BaseHead.astro** — `og:locale` agora é dinâmico (`pt_BR` / `en_US`) conforme prop `lang`.
- `[FIXED]` **BaseHead.astro** — `hreflang="en"` só é emitido na home; `hreflang="x-default"` adicionado.
- `[FIXED]` **gestao-financeira-pro.astro** — JSON-LD `courseMode` corrigido de `"Presencial"` para `"onsite"` (schema.org compliant).
- `[FIXED]` **astro.config.mjs** — `trailingSlash: 'never'` configurado; `sitemap({ filter })` exclui páginas `/en` do sitemap.
- `[FIXED]` **Titles & descriptions encurtados** (≤60 / ≤155 chars) em 8 páginas: `index`, `sobre`, `metodo`, `produtos/gestao-financeira-pro`, `mentores`, `hub-shark`, `cases`, `produtos/imersao`.
- `[FIXED]` **components.css** — form-field focus convertido de `:focus` para `:focus-visible` com `box-shadow` dourado de reforço visual.
- `[FIXED]` **index.astro** — id `"diferenciacão"` (com cedilha/til) corrigido para `"diferenciacao"`.
- `[FIXED]` **Header.astro / Footer.astro** — constante `WA_LINK` extraída para `src/config/links.ts` (também exporta `WA_NUMBER`). Alias `@config/*` adicionado ao `tsconfig.json`.
- `[FIXED]` **public/og-default.svg** — placeholder SVG 1200×630 criado (fundo Navy `#040A1C`, wordmark "HUB BUSINESS" + "PELO CENTRO-OESTE" em dourado `#C4A973`). `BaseHead.astro` agora aponta para `.svg` como fallback default.

---

## Notas técnicas para go-live

- `FORM_ID_PLACEHOLDER` (item 1) **barra o formulário de contato em produção** — prioridade máxima.
- `og-default.svg` é um placeholder tipográfico — substituir por JPG/PNG real antes do go-live (redes sociais tratam SVG de forma inconsistente em OG).
- Fotos dos mentores ausentes causam imagens quebradas nas páginas `/mentores` e fichas de produto.
