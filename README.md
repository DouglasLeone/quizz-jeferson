# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  # Quiz (React + TypeScript + Vite)

  Projeto de exemplo: um Quiz em React + TypeScript + Vite com persistência local (LocalStorage) e uma página Admin para criar perguntas dinamicamente.

  **Principais arquivos e pastas**
  - `src/view/Home.tsx` — tela inicial
  - `src/view/Quiz.tsx` — tela do quiz (consome o serviço `getQuiz()`)
  - `src/view/Result.tsx` — resultado final
  - `src/view/Admin.tsx` — página para criar/editar perguntas (salva em LocalStorage)
  - `src/models/quiz.ts` — tipos / interfaces
  - `src/mocks/quizData.ts` — mock usado quando não há dados salvos
  - `src/services/quizService.ts` — leitura/gravação em LocalStorage (`@quiz_questions`)

  ## Rodar o projeto

  Instale dependências e execute em modo dev:

  ```bash
  npm install
  npm run dev
  ```

  Build de produção:

  ```bash
  npm run build
  ```

  ## Uso da página Admin

  - Acesse `/admin` no navegador (rota registrada em `src/App.tsx`).
  - Preencha Título e Descrição do quiz.
  - Adicione perguntas: escreva o enunciado, as opções e marque a opção correta.
  - Clique em **Salvar Quiz** para gravar no LocalStorage.

  Os dados são armazenados em LocalStorage sob a chave `@quiz_questions`. Ao abrir a tela do quiz (`/Quiz`), o aplicativo tentará carregar esse quiz; se não houver nada salvo, será usado o mock em `src/mocks/quizData.ts`.

  ### Testando manualmente via console
  No console do navegador você pode inserir um quiz manualmente:

  ```js
  const quiz = { id: 'test', title: 'Meu Quiz', description: 'Teste', questions: [ /* ... */ ] };
  localStorage.setItem('@quiz_questions', JSON.stringify(quiz));
  ```

  ## Observações e dicas
  - TailwindCSS: verifique que `src/styles/index.css` está importado apenas em `src/main.tsx` para evitar cargas duplicadas.
  - UUID: o projeto usa `uuid` para gerar ids das perguntas/opções.
  - Para limpar os dados salvos, remova a chave `@quiz_questions` no DevTools ou use a função `clearStoredQuiz()` (em `src/services/quizService.ts`).

  Se quiser, eu atualizo o README com exemplos prontos de payload para `@quiz_questions`, ou adiciono instruções para editar um quiz existente na página Admin.
  },
