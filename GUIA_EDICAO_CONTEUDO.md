# Guia de Edição de Conteúdo — HUB BUSINESS Site

Instruções para o cliente (Thalles) editar o conteúdo **sem precisão de conhecimento técnico**.

---

## 1. Trocar Textos de Uma Página

### Localizar a página
- Home = `src/pages/index.astro`
- Sobre = `src/pages/sobre.astro`
- Mentores = `src/pages/mentores.astro`
- Método = `src/pages/metodo.astro`
- Cases = `src/pages/cases.astro`
- Contato = `src/pages/contato.astro`
- Privacidade = `src/pages/privacidade.astro`
- Produtos = `src/pages/produtos/*.astro` (Imersão, Consultoria, etc)

### Editar texto
1. Abrir arquivo `.astro` em um editor de texto (VS Code, Notepad++, etc)
2. Procurar o texto que quer trocar (Ctrl+F)
3. Encontrar em componentes assim:
   ```
   <HeroBlock heading="Hub Business — Mentoria para Empresários" />
   ```
   ou
   ```
   <h2>Sua Mentoria Começa Aqui</h2>
   ```
4. Trocar direto (sem quebrar as aspas e as tags)
5. Salvar arquivo (Ctrl+S)
6. Rodar localmente para visualizar: `npm run dev`

### Exemplo prático
**Antes:**
```astro
<HeroBlock heading="Hub Business — Mentoria para Empresários" />
```

**Depois (seu novo heading):**
```astro
<HeroBlock heading="Hub Business — Transformação Empresarial" />
```

---

## 2. Trocar Número de WhatsApp

**Único lugar para editar:** `src/config/links.ts`

```typescript
export const WHATSAPP = 'https://wa.me/5562999999999';
// Trocar para seu número: wa.me/55[DDD][9DÍGITOS]
```

Todas as páginas (footer, CTA, etc) usam este número automaticamente.

---

## 3. Trocar ID do Formspree (Formulário de Contato)

### Localizar
- Arquivo: `src/pages/contato.astro`
- Procurar: `action=` no formulário

### Encontrar a linha (por volta de linha 103)
```html
<form action="https://formspree.io/f/FORM_ID_PLACEHOLDER" method="POST">
```

### Substituir FORM_ID_PLACEHOLDER
1. Ir para **formspree.io**
2. Criar conta / login
3. Nova form
4. Copiar o **ID** gerado (formato: `mjqwkpqe`)
5. Voltar ao arquivo
6. Trocar `FORM_ID_PLACEHOLDER` pelo ID real:
   ```html
   <form action="https://formspree.io/f/mjqwkpqe" method="POST">
   ```

---

## 4. Adicionar Novo Case / Depoimento

### Localizar
- Arquivo: `src/pages/cases.astro`

### Encontrar array `cases`
No começo do arquivo, dentro de `---`, tem um array com os cases:
```astro
const cases = [
  {
    id: 'caso-1',
    title: 'Case Nome',
    authorName: 'Fulano',
    context: 'Descrição...',
    challenge: 'Desafio...',
    solution: 'Solução...',
    result: 'Resultado...',
    image: 'case-foto.jpg'
  },
  ...
];
```

### Adicionar novo case
```astro
{
  id: 'caso-novo',
  title: 'Novo Case',
  authorName: 'João Silva',
  context: 'João era...',
  challenge: 'Enfrentava...',
  solution: 'Hub Business ofereceu...',
  result: 'Crescimento de 150%',
  image: 'joao-case.jpg'
}
```

**Importante:** A foto (`joao-case.jpg`) deve estar em `public/images/reports/`

---

## 5. Trocar Fotos

### Localizar a pasta
- **Mentores:** `public/images/mentores/`
- **Reports/Cases:** `public/images/reports/`
- **Geral:** `public/images/`

### Trocar uma foto
1. Pegar sua nova foto em JPG ou PNG
2. Salvar com o **mesmo nome** da foto antiga
3. Substituir arquivo na pasta (sobrescrever)
4. Rodar `npm run dev` — mudança aparece instantaneamente

### Exemplo
- Foto antiga: `public/images/mentores/ana-paixao.jpg`
- Nova foto: salvar como `ana-paixao.jpg` na mesma pasta
- Pronto, a página já mostra a nova foto

---

## 6. Atualizar Dados dos Mentores

### Localizar
- Arquivo: `src/pages/mentores.astro`

### Encontrar array `mentores` (começo do arquivo)
```astro
const mentores = [
  {
    name: 'Ana Paixão',
    area: 'Vendas B2B',
    bio: 'Especialista em...',
    image: 'ana-paixao.jpg'
  },
  ...
];
```

### Editar um mentor
```astro
{
  name: 'Ana Paixão',                         // Nome completo
  area: 'Vendas e Consultoria Estratégica',   // Especialidade (trocar aqui)
  bio: 'Sou especialista em vendas com 15 anos de experiência...',  // Bio (trocar aqui)
  image: 'ana-paixao.jpg'                     // Foto em public/images/mentores/
}
```

### Adicionar novo mentor
```astro
{
  name: 'Nome Completo',
  area: 'Sua Especialidade',
  bio: 'Sua biografia com experiência...',
  image: 'nome-completo.jpg'  // a foto deve estar em public/images/mentores/
}
```

---

## 7. Editar Informações de Contato (Página Contato)

### Localizar
- Arquivo: `src/pages/contato.astro`

### Campos a trocar

#### CEP
Procurar: `[CEP — pendente]` (por volta da linha 242)
```astro
postalCode: '[CEP — pendente]',  // trocar para: '74015-020'
```

#### Horário
Procurar: `[Confirmar horário com Thalles]` (por volta da linha 250)
```astro
openingHours: '[Confirmar horário com Thalles]',  // trocar para: 'Seg–Sex 08:00–18:00'
```

#### E-mail DPO (LGPD)
Localizar em `src/pages/privacidade.astro` (linha ~111)
```astro
<p>Encarregado de Dados: <strong>[e-mail DPO — pendente]</strong></p>
```
Trocar para o e-mail real.

---

## 8. Trocar Datas das Turmas

As datas aparecem em várias páginas (ex: "12 DE MAIO DE 2026").

### Localizar e trocar
- Procurar cada ocorrência com Ctrl+F em cada arquivo `.astro`
- Trocar para a data correta
- Arquivos: `src/pages/index.astro`, `src/pages/produtos/*.astro`, etc

---

## 9. Atualizar Link do Hotmart (Coletânea)

### Localizar
- Arquivo: `src/pages/produtos/coletanea.astro`

### Encontrar o button/link
Procurar: `href=` no arquivo
```astro
<Button href="https://hotmart.com/[LINK_PLACEHOLDER]">
```

Trocar `[LINK_PLACEHOLDER]` pelo link real do Hotmart.

---

## 10. Trocar OG Image (Compartilhamento em Redes)

### Localizar
- Pasta: `public/`

### O que trocar
- **Arquivo atual:** `og-default.svg` (fallback)
- **Novo arquivo esperado:** `og-default.jpg` (1200×630px)

1. Pegar imagem 1200×630px em JPG
2. Salvar como `public/og-default.jpg`
3. Pronto — compartilhamentos em redes mostram a nova imagem

---

## NÃO MEXA AQUI (Requer Desenvolvedor)

🚫 **Não editar sem ajuda de dev:**
- `src/components/` — componentes reutilizáveis
- `src/layouts/` — estrutura de páginas
- `src/styles/` — CSS global
- `astro.config.mjs` — configuração do projeto
- `package.json` — dependências

Se precisar mudar algo desses arquivos, fale com o desenvolvedor.

---

## Salvar e Testar

Depois de cada mudança:

```bash
# 1. Rodar localmente
npm run dev

# 2. Abrir navegador em http://localhost:4321
# 3. Verificar mudança
# 4. Ctrl+S para salvar no editor

# 5. Dar commit (opcional, deixar pra dev fazer)
# ou simplesmente deixar pronto para dev dar commit
```

---

## Dúvidas Comuns

**P: Posso apagar linhas inteiras?**
R: Só apague se souber o que está fazendo. Melhor deixar pra dev revisar.

**P: O que são os `{ }` e `< >`?**
R: São sintaxe do Astro. Não quebre eles ao editar — sempre feche tags como `</div>`.

**P: Onde vejo minha página depois de editar?**
R: Rodar `npm run dev` no terminal, abrir http://localhost:4321

**P: Quebrei algo e não consigo consertar.**
R: Fazer undo (Ctrl+Z) ou reverter o arquivo. Backup está no GitHub (dev recupera).

**P: Preciso adicionar uma página nova inteira?**
R: Contactar desenvolvedor — requer novo arquivo + roteamento.

---

## Contato

- **Dúvidas sobre edição:** Este guia
- **Quebra técnica:** Contactar dev
- **Novos mentores / produtos:** Contactar Thalles
- **Deploy / Go-live:** Ver `../HANDOFF_DEPLOY.md`
