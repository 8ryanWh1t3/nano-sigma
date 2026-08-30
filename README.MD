# nano-sigma

A tiny live statistics dashboard. Add data points and watch the **count**, **sum**,
**mean**, and **standard deviation (σ)** update in real time.

It's a small, dependency-light full-stack app: an Express JSON API plus a modern,
zero-build vanilla-JS frontend.

## Stack

- **Runtime:** Node.js (>= 20)
- **Server:** [Express](https://expressjs.com/)
- **Frontend:** static HTML/CSS/JS served from `public/`
- **Tests:** Node's built-in test runner (`node --test`)
- **Lint:** ESLint (flat config)
- **Persistence:** a small JSON file (`data/dataset.json`), created on first write

## Getting started

```bash
npm install       # install dependencies
npm run dev       # start the server with live reload on http://localhost:3000
```

Then open http://localhost:3000 and start adding numbers.

### Other commands

```bash
npm start         # start the server (no watch)
npm test          # run unit + API tests
npm run lint      # lint the codebase
```

## Configuration

| Env var     | Default                 | Description                          |
| ----------- | ----------------------- | ------------------------------------ |
| `PORT`      | `3000`                  | Port the server listens on           |
| `HOST`      | `0.0.0.0`               | Host/interface to bind               |
| `DATA_FILE` | `data/dataset.json`     | Where the dataset is persisted       |

## API

| Method   | Path           | Description                                   |
| -------- | -------------- | --------------------------------------------- |
| `GET`    | `/api/health`  | Health check → `{ "status": "ok" }`           |
| `GET`    | `/api/stats`   | Current values and computed statistics        |
| `POST`   | `/api/values`  | Add a data point: body `{ "value": <number> }`|
| `DELETE` | `/api/values`  | Clear all data points                         |

Example:

```bash
curl -s -X POST http://localhost:3000/api/values \
  -H 'Content-Type: application/json' \
  -d '{"value": 42}'
```

## Project layout

```
src/
  server.js   # Express app + routes
  stats.js    # pure statistics helpers (unit tested)
  store.js    # tiny JSON-file-backed data store
public/       # frontend (index.html, styles.css, app.js)
test/         # node:test unit + API tests
```

## Cloud Agent environment

This repository is configured for [Cursor Cloud Agents](https://cursor.com/docs/cloud-agent/setup)
via `.cursor/environment.json`: `npm install` prepares dependencies and a `web`
terminal runs the dev server on port 3000.
