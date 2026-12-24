# OrganizeTasks – Testes End-to-End (E2E)

Projeto de automação de Testes End-to-End (E2E) para o site [OrganizeTasks](https://organize-tasks-one-delta.vercel.app), desenvolvido com **Playwright** e **TypeScript**, seguindo o padrão **Page Object Model (POM)** e boas práticas, como a criação e reutilização de **Fixtures** para compartilhar recursos e preparar os cenários de teste.

> 📌 **Status:** Concluído.

---

## 📑 Sumário

1. [Visão geral](#visão-geral)
2. [Pré-requisitos e instalação](#pré-requisitos-e-instalação)
3. [Configuração de ambiente](#configuração-de-ambiente)
4. [Execução dos testes](#execução-dos-testes)
5. [Documentação dos cenários e casos de teste](#documentação-dos-cenários-e-casos-de-teste)

---

## Visão geral

O objetivo deste projeto é validar os principais fluxos do site [OrganizeTasks](https://organize-tasks-one-delta.vercel.app), simulando o comportamento real de um usuário.

Esse projeto contém 31 cenários de teste automatizados, dentre eles, cadastro e autenticação, além da gestão e filtragem de tarefas, incluindo ainda situações comuns, como campos não preenchidos e credenciais inválidas.

---

## Pré-requisitos e instalação

[Node.js](https://nodejs.org) (recomenda-se a versão LTS).

```bash
# 1. Clona o repositório
git clone <repository-url>
cd organize-tasks-playwright-e2e

# 2. Instala as dependências
npm install

# 3. Instala o navegador utilizado pelo Playwright
npx playwright install chromium
```

---

## Configuração de ambiente

Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:

```env
BASE_URL=https://organize-tasks-one-delta.vercel.app
```

---

## Execução dos testes

```bash
# Executa todos os testes
npx playwright test

# Executa um arquivo específico
npx playwright test tests/authentication-spec.ts

# Executa um teste pelo título
npx playwright test -g "should successfully register the user"

# Executa com o modo de interface do Playwright
npx playwright test --ui

# Executa os testes com o navegador visível
npx playwright test --headed

# Abre o relatório da última execução
npx playwright show-report
```

---

## Documentação dos cenários e casos de teste

A documentação dos [cenários e casos de teste](https://app.notion.com/p/OrganizeTasks-Automa-o-de-Testes-End-to-End-E2E-440b8540119c801b9564f775f15d0bc4?source=copy_link) está disponível para consulta.

> 🚨 **Observação:** A documentação ainda está em construção e está sendo disponibilizada gradualmente.