# HUB BUSINESS · Site Institucional

Site estático otimizado construído com Astro 4, deployado no Vercel com formulário integrado via Formspree.

## Stack

- **Framework:** Astro 4.16+
- **Hosting:** Vercel
- **Formulário:** Formspree
- **SEO:** Sitemap automático (@astrojs/sitemap)
- **i18n:** pt-BR (root) + en (placeholder)
- **Node:** >=18.0.0

## Quick Start

### Instalar e rodar localmente

```bash
npm install
npm run dev       # localhost:4321
npm run build     # gera ./dist (otimizado)
npm run preview   # visualiza build
```

## Estrutura do Projeto

```
src/
├── pages/           # 19 páginas .astro (roteamento automático)
│   ├── index.astro              (home)
│   ├── sobre.astro
│   ├── mentores.astro
│   ├── metodo.astro
│   ├── cases.astro
│   ├── contato.astro            (com formulário Formspree)
│   ├── privacidade.astro
│   ├── termos.astro
│   ├── radio.astro
│   ├── hub-shark.astro
│   ├── obrigado.astro           (after form submission)
│   ├── produtos/
│   │   ├── index.astro
│   │   ├── cafe-da-manha.astro
│   │   ├── coletanea.astro
│   │   ├── consultoria-individual.astro
│   │   ├── gestao-financeira-pro.astro
│   │   ├── imersao.astro
│   │   └── precifica-pro.astro
│   └── en/
│       └── index.astro          (english placeholder)
├── components/      # Componentes reutilizáveis
│   ├── Header.astro
│   ├── Footer.astro
│   ├── HeroBlock.astro          (seções hero genéricas)
│   ├── Button.astro
│   ├── MentorCard.astro
│   ├── ProductCard.astro
│   ├── BaseHead.astro           (metatags)
│   └── ...
├── layouts/         # Layouts (BaseLayout.astro principal)
├── styles/          # CSS global + variáveis de design
└── i18n/            # Strings traduzidas

public/
├── images/
│   ├── mentores/    # 9 fotos dos mentores (ver README.md local)
│   ├── reports/     # Imagens de relatórios / cases
│   └── ...
├── favicon.svg
├── robots.txt
└── og-default.svg   # OG image fallback (substituir por og-default.jpg)
```

## Como Adicionar Uma Página Nova

1. **Criar arquivo** em `src/pages/minha-pagina.astro` (ou em subpasta como `src/pages/produtos/novo-produto.astro`)

2. **Herdar o layout** principal:
   ```astro
   ---
   import BaseLayout from '../layouts/BaseLayout.astro';
   ---
   
   <BaseLayout title="Título da Página" description="Descrição para SEO">
     <main>
       <h1>Conteúdo aqui</h1>
     </main>
   </BaseLayout>
   ```

3. **Definir metadados SEO** nos props do layout:
   - `title` (requerido): aparece na aba do navegador e no og:title
   - `description` (requerido): meta description e og:description
   - `image` (opcional): og:image customizada (default = og-default.svg)

## Como Editar Mentores

### Adicionar/trocar fotos
- Substituir arquivos em `public/images/mentores/`
- Manter nomes: `[nome-em-kebab-case].jpg` (ex: `ana-paixao.jpg`, `joão-silva.jpg`)
- Tamanho recomendado: 400x500px mínimo

### Atualizar nome, bio e especialidade
- Editar array `mentores` em `src/pages/mentores.astro` (início do frontmatter)
- Cada mentor tem: `{ name, area, bio, image }`
- O arquivo `PENDENCIAS.md` documenta mentores com dados incompletos

## Como Editar Conteúdo

### Trocar textos de páginas
- Abrir arquivo `.astro` em `src/pages/`
- Localizar componentes como `<HeroBlock heading="..." />` ou tags HTML
- Editar diretamente (sem precisão de dev para texto simples)
- Mais instruções em `GUIA_EDICAO_CONTEUDO.md`

### Trocar número de WhatsApp
- Editar único lugar: `src/config/links.ts` (campo `whatsapp`)
- Todas as páginas puxam este valor automaticamente

### Trocar ID do Formspree
- Editar `src/pages/contato.astro`
- Procurar atributo `action=` no formulário
- Substituir `action="https://formspree.io/f/[FORM_ID_PLACEHOLDER]"`
- Criar conta em **formspree.io** e gerar ID real

## Deploy no Vercel

### Primeira vez
1. Criar repositório GitHub com este projeto
2. No Vercel: botão "New Project" → selecionar repo
3. Framework: auto-detecta Astro
4. Build command: auto (ou `astro build`)
5. Output directory: `dist`
6. Variáveis de ambiente: nenhuma obrigatória (site é SSG)
7. Deploy

### Depois (automático)
- Todo push em `main` dispara redeploy automático
- Vercel valida build antes de publicar

## Variáveis de Ambiente

Este projeto não requer variáveis de ambiente em produção — é um site estático (SSG).

O formulário de contato usa Formspree, que funciona com integração CORS sem setup de env vars.

## Documentação Adicional

- **Conteúdo:** veja `GUIA_EDICAO_CONTEUDO.md` para instruções passo a passo
- **Pendências:** veja `PENDENCIAS.md` para lista de dados + assets faltantes
- **Deploy:** veja `../HANDOFF_DEPLOY.md` para checklist pré-produção

## Suporte

Contactar Thalles (Hub Business) para:
- Dúvidas sobre conteúdo
- Novos mentores / produtos
- Questões comerciais

Contactar desenvolvimento para:
- Mudanças de layout / design
- Novos componentes
- Otimizações / bugs
