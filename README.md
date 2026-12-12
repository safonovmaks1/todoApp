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

The Firebase example uses configuration in `src/firebase.js`. Configure your own Firebase project and verify Realtime Database security rules before use. Client-side Firebase configuration is not a substitute for database access rules.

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

Firebase необходимо настроить под собственный проект и проверить правила доступа к Realtime Database. Не используйте реальные пользовательские данные в демонстрационной конфигурации.

</details>
