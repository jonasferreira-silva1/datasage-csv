# 📊 Análise de Dados - Ferramenta de Análise Exploratória

Aplicação web gratuita para **análise exploratória de qualquer dado**. Envie um arquivo CSV (vendas, joias, inventário, etc.) e receba tabela dos dados, gráficos em português (barras e pizza) e resumos em linguagem simples — sem necessidade de conhecimento prévio.

## 📌 Resumo do Projeto

| Item         | Descrição                                                                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Objetivo** | Permitir que qualquer pessoa analise um CSV: ver os dados em tabela, entender o que cada coluna representa e visualizar em gráficos de barras e pizza. |
| **Público**  | Qualquer usuário (não exige conhecimento em dados ou planilhas).                                                                                       |
| **Fluxo**    | 1) Upload do CSV → 2) Clicar em **Iniciar Análise** → 3) Ver tabela, resumo das colunas e gráficos gerados automaticamente.                            |
| **Stack**    | Next.js 16, React 19, TypeScript, Tailwind CSS, Recharts, React Dropzone.                                                                              |
| **Dados**    | Processamento 100% no navegador; nenhum dado é enviado a servidor.                                                                                     |

## 🎯 Sobre o Projeto

Ferramenta de **análise de dados genérica** (não só vendas) desenvolvida com **Next.js 16**, **React 19**, **TypeScript** e **Tailwind CSS**. Aceita **qualquer CSV** com cabeçalho na primeira linha: o sistema infere tipos (numérico, texto, data), traduz nomes de colunas para português (ex.: Silver → Prata, Forecast_Date → Data da previsão) e gera tabela, resumos e gráficos em português.

### ✨ Funcionalidades Principais

- **📤 Upload de CSV**: Arraste e solte qualquer CSV; primeira linha = cabeçalho das colunas.
- **▶️ Iniciar Análise**: Botão para rodar a análise exploratória após o upload (não analisa automaticamente).
- **📋 Tabela dos Dados**: Visualização dos dados brutos em colunas, com paginação e nomes das colunas em português.
- **📊 Resumo dos Dados**: Cards por coluna explicando o tipo (numérico, texto, data) e estatísticas (mín, máx, média, total, valores únicos), em português.
- **📈 Gráficos (barras e pizza)**: Geração automática com Recharts, todos em português:
  - **Barras**: quantidade por categoria, quantidade por data, total numérico por categoria.
  - **Pizza**: proporção por categoria, proporção de totais por categoria.
- **🌐 Nomes em português**: Colunas como Silver, Gold, Platinum, Forecast_Date, price etc. são exibidas como Prata, Ouro, Platina, Data da previsão, Preço.
- **📄 Exportar relatório**: Download de relatório em texto com resumo das colunas e estatísticas.
- **🎨 Interface**: Design responsivo, tema escuro; gráficos com cores visíveis (eixos e grade legíveis).

## 🛠️ Tecnologias Utilizadas

### Core

- **Next.js 16.0.10** - Framework React para produção
- **React 19.2.0** - Biblioteca JavaScript para interfaces
- **TypeScript 5** - Tipagem estática para JavaScript
- **Tailwind CSS 4.1.9** - Framework CSS utility-first

### Bibliotecas Principais

- **Recharts 2.15.4** - Biblioteca de gráficos para React
- **React Dropzone 14.4.0** - Upload de arquivos com drag-and-drop
- **Radix UI** - Componentes acessíveis e customizáveis
- **Lucide React** - Ícones modernos
- **Zod 3.25.76** - Validação de esquemas
- **React Hook Form 7.60.0** - Gerenciamento de formulários
- **Next Themes 0.4.6** - Suporte a temas claro/escuro

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado:

- **Node.js** (versão 18 ou superior)
- **pnpm** (gerenciador de pacotes) - ou npm/yarn

## 🚀 Como Rodar o Projeto

### 1. Clone o repositório (se aplicável)

```bash
git clone <url-do-repositorio>
cd sales-analysis-project
```

### 2. Instale as dependências

```bash
pnpm install
```

Ou se preferir usar npm:

```bash
npm install
```

### 3. Execute o servidor de desenvolvimento

```bash
pnpm dev
```

Ou com npm:

```bash
npm run dev
```

### 4. Acesse a aplicação

Abra seu navegador e acesse:

```
http://localhost:3000
```

## 📁 Estrutura do Projeto

```
sales-analysis-project/
├── app/                      # Next.js
│   ├── layout.tsx            # Layout raiz
│   ├── page.tsx              # Página principal
│   └── globals.css           # Estilos globais
├── components/
│   ├── ui/                   # Componentes de UI (Radix UI)
│   ├── upload-section.tsx    # Upload de CSV + botão Iniciar Análise
│   ├── data-table-section.tsx # Tabela dos dados (colunas em português)
│   ├── dynamic-insights.tsx  # Resumo das colunas e estatísticas
│   ├── dynamic-charts.tsx    # Gráficos de barras e pizza
│   ├── hero-section.tsx      # Hero
│   ├── navigation.tsx        # Navegação
│   └── ...
├── lib/
│   ├── data-context.tsx      # Estado global, análise exploratória, nomes em PT
│   └── utils.ts
├── public/
└── package.json
```

## 📊 Formato do CSV

**Qualquer CSV** com a primeira linha como cabeçalho (nomes das colunas). Não há formato fixo: o sistema infere automaticamente:

- **Colunas numéricas**: valores que parecem número (ex.: preço, quantidade).
- **Colunas de data**: valores no formato `YYYY-MM-DD` ou `DD/MM/YYYY`.
- **Colunas de texto**: resto (categorias, nomes, etc.).

Nomes em inglês como `Silver`, `Gold`, `Forecast_Date`, `price` são exibidos em português (Prata, Ouro, Data da previsão, Preço) na tabela e nos gráficos.

## 🎨 Funcionalidades da Interface

### Seções da Página

1. **Hero**: Apresentação e botão "Começar Análise"
2. **Upload**: Arraste CSV → confirmação → botão **Iniciar Análise**
3. **Tabela dos Dados**: Dados brutos em colunas, paginados, com nomes em português
4. **Resumo dos Dados**: Cards por coluna (tipo + estatísticas) e texto "O que esses dados representam"
5. **Gráficos Gerados**: Barras e pizza, títulos e tooltips em português
6. **Project / Skills / Contact / Footer**: Sobre o projeto e autor

### O que a Análise Faz

- **Identifica tipos**: numérico, texto, data por coluna.
- **Estatísticas**: para numéricas (mín, máx, média, total); para texto/data (valores únicos).
- **Gráficos**: barras para quantidade por categoria e por data; pizza para proporções; barras para soma numérica por categoria.
- **Texto em português**: nomes de colunas e rótulos (Quantidade, Total, Data, etc.).

## 📦 Scripts Disponíveis

```bash
# Desenvolvimento
pnpm dev          # Inicia servidor de desenvolvimento

# Produção
pnpm build        # Cria build de produção
pnpm start        # Inicia servidor de produção

# Qualidade
pnpm lint         # Executa o linter
```

## 🌐 Deploy

A aplicação pode ser facilmente deployada em plataformas como:

- **Vercel** (recomendado para Next.js)
- **Netlify**
- **AWS Amplify**
- **Railway**

Para deploy na Vercel:

```bash
# Instale a CLI da Vercel
npm i -g vercel

# Faça o deploy
vercel
```

## 🔧 Configurações

### Next.js Config

O arquivo `next.config.mjs` está configurado para:

- Ignorar erros de TypeScript durante o build (para desenvolvimento)
- Desabilitar otimização de imagens (pode ser ajustado conforme necessário)

### TypeScript

O projeto usa TypeScript com configurações estritas. Os caminhos são configurados com alias `@/*` para facilitar imports.

## 📝 Licença

Este projeto é de código aberto e está disponível para uso livre.

## 👤 Autor

**Jonas Silva**

- GitHub: [@jonasferreira-silva1](https://github.com/jonasferreira-silva1)
- LinkedIn: [jonas-silva01](https://www.linkedin.com/in/jonas-silva01/)

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## 📄 Notas

- A aplicação processa os dados completamente no lado do cliente (browser)
- Nenhum dado é enviado para servidores externos
- Todos os cálculos são realizados localmente após o upload do arquivo
- O arquivo CSV não é armazenado em nenhum servidor

---

**Desenvolvido com ❤️ usando Next.js e React**
