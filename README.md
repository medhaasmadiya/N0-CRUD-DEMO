# Node CRUD Demo (TypeScript + Express)

A simple, cleanly layered Node.js backend built with TypeScript and Express.
It implements full in-memory CRUD operations for a `User` entity and includes Swagger API documentation.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- Swagger (`swagger-ui-express`, `swagger-jsdoc`)

## Features

- Layered architecture (`routes -> controllers -> services -> models/types`)
- In-memory storage (no database)
- Full CRUD for `User`
- Async service/controller methods
- Express JSON middleware
- 404 handling for missing users
- Swagger UI at `/api-docs`

## User Entity

```ts
{
  id: number;
  name: string;
  email: string;
}
```

## Project Structure

```text
src/
  app.ts
  server.ts
  swagger.ts
  routes/
    user.routes.ts
  controllers/
    user.controller.ts
  services/
    user.service.ts
  models/
    user.model.ts
  types/
    user.types.ts
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run in development

```bash
npm run dev
```

Server starts on:

```text
http://localhost:3000
```

### 3. Build for production

```bash
npm run build
```

### 4. Start compiled build

```bash
npm start
```

## NPM Scripts

- `npm run dev` - Runs server with `ts-node-dev` (auto-reload)
- `npm run build` - Compiles TypeScript to `dist/`
- `npm start` - Runs compiled app from `dist/server.js`

## API Documentation (Swagger)

After starting the server, open:

```text
http://localhost:3000/api-docs
```

You can execute all endpoints directly from the Swagger UI.

## API Endpoints

Base URL: `http://localhost:3000`

### 1. Create User

- **POST** `/users`
- Body:

```json
{
  "name": "Alice",
  "email": "alice@example.com"
}
```

- Response: `201 Created`

### 2. Get All Users

- **GET** `/users`
- Response: `200 OK`

### 3. Get User by ID

- **GET** `/users/:id`
- Response: `200 OK` or `404 Not Found`

### 4. Update User

- **PUT** `/users/:id`
- Body (partial allowed):

```json
{
  "name": "Alice Updated",
  "email": "alice.updated@example.com"
}
```

- Response: `200 OK` or `404 Not Found`

### 5. Delete User

- **DELETE** `/users/:id`
- Response: `200 OK` or `404 Not Found`

## Error Handling

- Returns `404` with `{ "message": "User not found" }` when a user does not exist.
- Returns `400` for invalid user IDs.
- Returns `500` for unexpected server errors.

## Quick Test via curl

```bash
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d "{\"name\":\"Alice\",\"email\":\"alice@example.com\"}"
curl http://localhost:3000/users
curl http://localhost:3000/users/1
curl -X PUT http://localhost:3000/users/1 -H "Content-Type: application/json" -d "{\"name\":\"Alice Updated\"}"
curl -X DELETE http://localhost:3000/users/1
```

## Notes

- Data is stored in-memory and resets whenever the server restarts.
- `index.js` is legacy and not used by the TypeScript flow.