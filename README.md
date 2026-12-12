# Todo App — Multiple Data Sources

**A React task-list project exploring remote APIs, JSON Server, and Firebase Realtime Database.**

## Implementations

The application contains separate task-list components demonstrating different data sources:

- **JSONPlaceholder** — fetches and displays a remote list of tasks.
- **JSON Server** — demonstrates local REST-style task operations.
- **Firebase Realtime Database** — demonstrates live data subscription and task create, edit, and delete operations.

The interfaces also include loading states, search, and sorting.

## Technology

- React 19
- Firebase Realtime Database
- Fetch API
- JSON Server (run separately)
- CSS Modules

## Run locally

Requirements: Node.js and npm.

Install dependencies and start the React app:

```bash
npm install
npm start
```

For the local JSON Server example, run this in a second terminal:

```bash
npx json-server@0.17.4 --watch src/db.json --port 3005
```

The JSON Server-backed component expects the API at `http://localhost:3005/todos`.

The Firebase example currently contains project-specific client configuration in `src/firebase.js`. Replace it with your own Firebase project configuration before reuse, restrict the browser API key where supported, and verify Realtime Database security rules. A Firebase web API key is not a server-side secret; database rules and provider restrictions are the actual access controls.

## Project status

An educational project comparing data-loading and persistence approaches. Some screens use external demo services; the local JSON Server must be started separately.

## Русская версия

<details>
<summary>Описание на русском</summary>

Приложение списка задач, в котором сравниваются три источника данных: JSONPlaceholder, локальный JSON Server и Firebase Realtime Database.

Есть состояния загрузки, поиск, сортировка, а для локального API — операции добавления, редактирования и удаления. Firebase-вариант использует подписку на изменения базы данных.

Запуск React-приложения:

```bash
npm install
npm start
```

Для JSON Server во втором терминале:

```bash
npx json-server@0.17.4 --watch src/db.json --port 3005
```

В `src/firebase.js` уже записана конфигурация конкретного Firebase-проекта. Перед повторным использованием замените её своей, ограничьте browser API key там, где это поддерживается, и обязательно проверьте правила доступа к Realtime Database. Firebase web API key сам по себе не является серверным секретом: доступ защищают правила базы данных и ограничения провайдера.

</details>
