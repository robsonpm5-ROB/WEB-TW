# Regras do Projeto Teamwork Management Dashboard

Este documento estabelece a stack tecnológica e as diretrizes específicas para o desenvolvimento e modificação desta aplicação. A adesão a estas regras garante consistência, manutenibilidade e alinhamento com a arquitetura existente do projeto.

## 1. Visão Geral da Stack Tecnológica

O aplicativo é construído com as seguintes tecnologias principais:

*   **Framework Frontend:** React (utilizando componentes funcionais e hooks).
*   **Linguagem:** TypeScript (obrigatório para todos os arquivos novos e modificados).
*   **Estilização:** Tailwind CSS (abordagem utility-first para todo o design e responsividade).
*   **Ícones:** Google Material Icons Outlined (carregados via CDN em `index.html`).
*   **Componentes UI:** Componentes customizados, estilizados diretamente com Tailwind CSS.
*   **Ferramenta de Build:** Vite.
*   **Navegação:** Atualmente, a navegação é baseada em estado (`currentView` em `App.tsx`), simulando rotas.
*   **Gerenciamento de Estado:** Utilização de hooks nativos do React (`useState`).
*   **Estrutura de Arquivos:** Componentes em `src/components/` e tipos em `src/types.ts`.

## 2. Diretrizes de Codificação e Uso de Bibliotecas

| Categoria | Biblioteca/Ferramenta Preferida | Regra de Uso |
| :--- | :--- | :--- |
| **Estilização** | Tailwind CSS | Todos os componentes devem ser estilizados usando classes de utilidade do Tailwind. Priorize designs responsivos. |
| **Componentes** | React + Tailwind CSS | Crie componentes pequenos e focados (preferencialmente com menos de 100 linhas). Nunca adicione múltiplos componentes a um único arquivo. |
| **Ícones** | Material Icons Outlined | Utilize os ícones do Material Icons Outlined, conforme já implementado no projeto. |
| **Estado** | React Hooks (`useState`, `useContext`) | Use o gerenciamento de estado nativo do React. Evite bibliotecas externas de estado. |
| **Persistência de Dados** | N/A (Em memória) | O aplicativo usa estado em memória. Se for necessária interação com banco de dados ou API, o usuário deve primeiro integrar uma solução de backend (ex: Supabase). |
| **Tipagem** | TypeScript | Garanta que todas as props, estados e variáveis sejam tipados corretamente. |