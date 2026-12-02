# API de Tarefas

**Aluno(a): Ana Beatriz Zancanaro Fumes

API de gestão de tarefas feita com Node.js, Express e MySQL, no padrão MVC.

## Como rodar

1. `npm install`
2. Copie o arquivo `.env.example` para `.env` e coloque a senha do seu MySQL.
3. No MySQL Workbench, abra e rode o arquivo `src/database/todo.sql` (raio ⚡).
4. `npm run dev` → o terminal mostra `Conectado ao MySQL!`.
5. Para conferir a API, em outro terminal: `npm run conferir`.

## Endpoints

_(Sprint 2: uma linha para cada rota da API)_

| Método | Rota | O que faz | Status de sucesso |
| :--- | :--- | :--- | :---: |
| GET | /tarefas | Lista todas as tarefas | 200 |
| GET | /tarefas/:id | Busca uma tarefa específica pelo ID | 200 |
| POST | /tarefas | Cria uma nova tarefa | 201 |
| PUT | /tarefas/:id | Atualiza todos os dados de uma tarefa | 200 |
| PATCH | /tarefas/:id | Atualiza parcialmente os dados de uma tarefa | 200 |
| DELETE | /tarefas/:id | Remove uma tarefa pelo ID | 200 |
| GET | /categorias | Lista todas as categorias | 200 |
| GET | /categorias/:id | Busca uma categoria específica pelo ID | 200 |
| POST | /categorias | Cria uma nova categoria | 201 |
| DELETE | /categorias/:id | Remove uma categoria pelo ID | 200 |


## Diagrama de classes

![Diagrama de classes](docs/diagrama-classes.png)

---

# Acompanhamento do projeto

**Quadro usado: GitHub Projects 

## Sprint 1 — Tarefas

**Quadro no início:**

![Quadro no início do Sprint 1](docs/sprint1-inicio.png)

**Quadro no fim:**

![Quadro no fim do Sprint 1](docs/sprint1-fim.png)

**Placar do `npm run conferir`:** Sprint 1: 14 de 14 · Bônus: 2 de 5

## Sprint 2 — Categorias e relacionamento

**Quadro no início:**

![Quadro no início do Sprint 2](docs/Sprint2-inicio.png)

**Quadro no fim:**

![Quadro no fim do Sprint 2](docs/sprint2-fim.png)

**Placar do `npm run conferir`:** Sprint 1:  14 de 14 · Sprint 2: 8  de 8 · Bônus: 5 de 5

## Reflexão final

- **O que aprendi:** Pude compreender melhor como as etapas de validação e funcionamento da API funcionam.
- **O que foi mais difícil:** Analisar e corrigir erros.
- **O que eu faria diferente:** Para a proxima melhoria minha estratégia para a realização da tarefa e buscaria administrar melhor meu tempo.
