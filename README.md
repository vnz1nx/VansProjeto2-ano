# E-commerce Vans — Vitrine Responsiva (Next.js)

**Demo online:** [vans-projeto2-ano.vercel.app](https://vans-projeto2-ano.vercel.app)

![Preview de ecommerce-vans](./docs/preview.png)

| Produtos em Destaque | Vitrine Responsiva & Rodapé |
| :---: | :---: |
| ![Produtos em Destaque](./docs/preview-2.png) | ![Vitrine Responsiva & Rodapé](./docs/preview-3.png) |


Vitrine web de e-commerce inspirada na linha de produtos da **Vans**, desenvolvida em equipe com **Next.js 15 + React 19**.

## O que é

Aplicação front-end de loja virtual estruturada em componentes modulares (`InicioVans`, `Cabecalho`, `Produtos` em grade grande/média/pequena e `RodaPe`), focada em layout responsivo, identidade visual de marca e exibição otimizada de catálogo de calçados e vestuário.

## Qual necessidade atende

Projeto criado em equipe durante a formação técnica/acadêmica para praticar a construção de uma loja virtual moderna com **componentização no Next.js App Router**, organização de CSS responsivo para telas desktop e mobile, tipografia otimizada (`next/font` com Geist) e fluxo colaborativo com Git/GitHub e deploy na Vercel.

## O que oferece

- **Cabeçalho e seção de abertura (`InicioVans` / `Cabecalho`):** banner principal com logo, barra de navegação e ícones via FontAwesome.
- **Vitrine de produtos em múltiplas escalas (`Produtos`):** organização em blocos de destaque (`ProdutosGrandes`, `ProdutosMedios` e `ProdutosPequenos`) com imagens locais otimizadas.
- **Layout responsivo:** estilos CSS ajustados para diferentes resoluções de tela.
- **Rodapé institucional (`RodaPe`):** estrutura de navegação complementar e informações da loja.
- **Demo online:** disponível em [vans-projeto2-ano.vercel.app](https://vans-projeto2-ano.vercel.app/).

## Como usar

### Requisitos
- **Node.js 18+** e **npm**

### Instalação e execução local
```bash
# 1. Clonar o repositório
git clone https://github.com/vnz1nx/ecommerce-vans.git
cd ecommerce-vans

# 2. Instalar dependências
npm install

# 3. Rodar o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

### Build de produção e lint
```bash
npm run build
npm start
npm run lint
```

### Stack principal
- **Framework:** Next.js 15, React 19, JavaScript
- **Ícones & Estilo:** FontAwesome, CSS modularizado, Geist Font (`next/font`)

## Decisões Técnicas & Aprendizados

- **Componentização por escala de vitrine (`ProdutosGrandes`, `ProdutosMedios`, `ProdutosPequenos`):** dividir a loja em blocos reutilizáveis facilitou o trabalho paralelo em equipe no Git e ajustes pontuais de responsividade por seção.
- **Assets locais + fontes otimizadas (`next/font`):** elimina dependência de URLs externas quebradas e garante carregamento consistente em telas desktop e mobile.
- **Padronização de branch e CI:** consolidado na branch `main` com remoção de pastas duplicadas e validação automática de build via GitHub Actions.
