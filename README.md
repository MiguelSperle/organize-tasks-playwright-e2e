# Organize Tasks – E2E Tests

Projeto de automação de Testes End-to-End (E2E) para o site [Organize Tasks](https://organize-tasks-one-delta.vercel.app), desenvolvido com **Playwright** and **TypeScript**, seguindo o padrão de projeto **Page Object Model (POM)**.

> 📌 **Status:** Concluído.

---

## 📑 Sumário

1. [Visão geral](#-visão-geral)
2. [Pré-requisitos e instalação](#-pré-requisitos-e-instalação)
3. [Executando os testes](#-executando-os-testes)
4. [Estrutura do projeto](#-estrutura-do-projeto)
5. [Conceitos centrais](#-conceitos-centrais)
6. [Convenções](#-convenções)

---

## 🎯 Visão geral

O objetivo deste projeto é validar os principais fluxos do site [Organize Tasks](https://organize-tasks-one-delta.vercel.app), simulando o comportamento real de um usuário.

---

## ✅ Pré-requisitos e instalação

**Prerequisites:** [Node.js](https://nodejs.org) (recomenda-se a versão LTS) e npm.

```bash
# 1. Clone o repositório
git clone <repository-url>
cd organize-tasks-playwright-e2e

# 2. Instale as dependências
npm install

# 3. Instale os navegadores do Playwright
npx playwright install
```

---

## ▶️ Executando os testes

```bash
# Executa todos os testes
npx playwright test

# Executa um arquivo específico
npx playwright test tests/file-name.spec.ts

# Executa testes pelo título
npx playwright test -g "specific test title"

# Executa com o modo de interface do Playwright
npx playwright test --ui

# Executa os testes com o navegador visível
npx playwright test --headed

# Abre o relatório da última execução
npx playwright show-report
```

---

## 🗂 Estrutura do projeto

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml      # Fluxo de CI do GitHub Actions
├── constants
│   └── index.ts
├── data/                       # Dados de teste
│   ├── tasks.ts
│   └── user.ts
├── fixtures/                   # Fixtures personalizadas do Playwright
│   └── index.ts
├── pages/                      # Page Objects, um para cada página
│   ├── manager/
│   │   └── page-manager.ts     # Centraliza o acesso aos Page Objects
│   ├── authentication-page.ts
│   ├── base-page.ts
│   ├── registration-page.ts
│   ├── task-management-page.ts
├── tests/                    
│   ├── setup/
│   │   └── auth.setup.ts       # Autentica uma vez e salva a sessão
│   ├── authentication.spec.ts
│   ├── registration.spec.ts
│   ├── task-filtering.spec.ts
│   └── task-management.spec.ts
├── utils/  
│   └── date.ts                 # Funções auxiliares para manipulação de datas
├── .gitignore                  # Arquivos e pastas ignorados pelo Git
├── package-lock.json
├── package.json
├── playwright.config.ts        # Configuração do Playwright
├── README.md
└── tsconfig.json               # Configuração do TypeScript
```

---

## 🧩 Conceitos centrais

### Page Object Model (POM)

Cada página do site tem uma classe em `pages/`, responsável por armazenar:

- os **seletores** (*locators*), que identificam os elementos da página;
- as **ações** (*actions*), que representam as interações com a página.

Os testes não usam seletores diretamente: eles chamam métodos dos Page Objects. Assim, quando a interface muda, o ajuste pode ser feito em um único lugar.

### Page Manager

A classe `PageManager` (`pages/manager/page-manager.ts`) cria e disponibiliza todos os Page Objects em um só lugar. Nos testes, ela é fornecida pela fixture `pm`, então não é necessário instanciar cada página manualmente.


### Fixtures

As fixtures em `fixtures/index.ts` estendem o `test` do Playwright com recursos prontos para uso nos testes, como:

- `pm`: o Page Manager;
- `tasksInStorage`: armazena as tarefas no LocalStorage para os testes que precisam de dados prévios;

Nos arquivos de teste, importe `test` e `expect` das fixtures, em vez de importá-los diretamente de `@playwright/test`.

### Dados de teste

Os arquivos em `data/` armazenam os dados usados nos testes, como tarefas e usuário. Isso evita repetir os mesmos valores nos arquivos de especificação.

### Constantes

As constantes em `constants/index.ts` armazenam valores compartilhados entre os testes, evitando definições repetidas.

### Reutilização da autenticação

O arquivo `tests/setup/auth.setup.ts` realiza a autenticação uma vez e salva a sessão em `playwright/.auth/user.json`. Os demais testes reutilizam essa sessão e começam já autenticados, o que torna a execução mais rápida.

O arquivo `user.json` é gerado automaticamente e não deve ser editado manualmente. Ele não é enviado para o repositório do GitHub, ao invés disso, é criado apenas localmente, durante a execução dos testes.

---

## 📐 Convenções

- **Specs:** recebem nomes relacionados ao assunto do teste e ficam em `tests/` (por exemplo, `authentication.spec.ts`).
- **Page Objects:** recebem o nome da página seguido de `-page` e ficam em `pages/` (por exemplo, `registration-page.ts`).
- **Títulos dos testes:** descrevem o comportamento esperado e são escritos em inglês (por exemplo, `should successfully end the session when logging out`).
- **Agrupamento:** use `test.describe` para agrupar cenários por contexto ou pelo ponto em que a ação começa.
- **Verificações:** ficam nos arquivos de teste, nunca nos Page Objects.

---

