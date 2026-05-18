# Quiz App - Atividade Educacional

## Informações da Disciplina

| Campo | Informação |
|-------|-----------|
| **Disciplina** | Programação para Internet I |
| **Professor** | Jefferson Soares |
| **Instituição** | Instituto Federal do Piauí (IFPI) - Campus Piripiri |
| **Finalidade** | Uso Educacional |
| **Período** | Atividade Prática |

---

## Descrição do Projeto

Este é um projeto educacional que implementa uma **aplicação de Quiz interativa** utilizando **React** com **TypeScript**. A atividade foi desenvolvida com o objetivo de aplicar e consolidar conceitos fundamentais de desenvolvimento web, incluindo:

- **Roteamento dinâmico** com React Router
- **Gerenciamento de estado** em componentes React
- **Estilização responsiva** com Tailwind CSS
- **Persistência de dados** com LocalStorage
- **Interface amigável e intuitiva** para a experiência do usuário

---

## Objetivos da Atividade

A aplicação atende aos seguintes objetivos de aprendizado:

1. **Fidelidade ao Design (UI/UX):** Desenvolvimento de uma interface visualmente coerente, utilizando um sistema de cores personalizado (`quiz-purple`, `quiz-yellow` e `quiz-dark`) aplicado consistentemente em todos os componentes.

2. **Gerenciamento de Rotas e Estado Dinâmico:** Implementação de múltiplas páginas com navegação fluida entre elas, incluindo a tela de resultados que exibe feedback personalizado baseado no desempenho do usuário.

3. **Persistência com LocalStorage:** Leitura e manipulação de dados dinâmicos armazenados no navegador, permitindo que questões sejam gerenciadas através de uma interface administrativa.

---

## Tecnologias Utilizadas

| Tecnologia | Descrição |
|-----------|-----------|
| **React** | Biblioteca JavaScript para construção de interfaces |
| **TypeScript** | Superset JavaScript com tipagem estática |
| **Vite** | Ferramenta moderna de build e desenvolvimento |
| **Tailwind CSS v4** | Framework CSS utilitário para estilização |
| **React Router Dom** | Biblioteca para gerenciamento de rotas |

---

## Como Executar o Projeto

### Pré-requisitos

- Node.js (versão 16.x ou superior)
- npm ou yarn

### Passos para Instalação

1. Clone o repositório ou baixe os arquivos:
   ```bash
   git clone <url-do-repositorio>
   cd quiz-react
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

4. Abra o navegador e acesse:
   ```
   http://localhost:5173
   ```

### Fluxo de Uso

> **Nota:** Na primeira execução, o aplicativo não conterá questões, pois elas são armazenadas no `localStorage` do navegador.

**Para adicionar questões:**

1. Acesse a tela de administração em `/admin`
2. Preencha o formulário com a pergunta, alternativas e resposta correta
3. Clique em "Adicionar Questão"
4. As questões serão armazenadas no `localStorage`
5. Acesse a página inicial e clique em "Iniciar Quiz" para responder as questões

---

## Estrutura do Projeto

```
quiz-react/
├── src/
│   ├── pages/
│   │   ├── Home.tsx          # Página inicial
│   │   ├── Quiz.tsx          # Página do quiz
│   │   ├── AdminQuestions.tsx # Página de administração
│   │   └── Result.tsx        # Página de resultados
│   ├── App.tsx               # Componente raiz
│   ├── main.tsx              # Ponto de entrada
│   └── index.css / App.css   # Estilos
├── public/                   # Arquivos estáticos
├── package.json             # Dependências e scripts
├── tsconfig.json            # Configuração TypeScript
└── vite.config.ts           # Configuração Vite
```

---

## Funcionalidades Principais

- **Home:** Página inicial com opção para iniciar um novo quiz
- **Quiz:** Interface interativa para responder questões com múltiplas escolhas
- **Administração:** Tela para cadastrar e gerenciar questões do quiz
- **Resultados:** Exibição de desempenho com feedback personalizado baseado na porcentagem de acertos

---

## Scripts Disponíveis

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Fazer build para produção
npm run build

# Visualizar build de produção localmente
npm run preview

# Executar linter (ESLint)
npm run lint
```

---

## Observações Importantes

- As questões são persistidas no `localStorage` do navegador
- Limpando o histórico/cache do navegador, os dados armazenados serão removidos
- Este é um projeto educacional desenvolvido como atividade prática
- Recomenda-se utilizar navegadores atualizados para melhor compatibilidade

---

## Conceitos Aplicados

### React & TypeScript
- Componentes funcionais com Hooks (`useState`, `useEffect`)
- Tipagem de componentes e props
- Roteamento com `react-router-dom`

### Estado e Props
- Gerenciamento de estado local com `useState`
- Passagem de dados entre componentes
- Context API (se utilizado)

### LocalStorage
- Armazenamento de dados no navegador
- Serialização e desserialização de objetos JSON
- Chave: `@quiz_questions`

### Estilização
- Tailwind CSS para estilos utilitários
- Tema personalizado com cores customizadas
- Layout responsivo

---

## Autor

Desenvolvido como atividade educacional para a disciplina de **Programação para Internet I**  
**Instituto Federal do Piauí (IFPI) - Campus Piripiri**  
**Professor:** Jefferson Soares
**Aluno:** Douglas Leone