import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/server.js';
import { DataStore } from '../src/store.js';

function makeApp() {
  // In-memory store (no file path) so tests do not touch disk.
  return createApp(new DataStore(null));
}

async function listen(app) {
  return new Promise((resolve) => {
    const server = app.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, base: `http://127.0.0.1:${port}` });
    });
  });
}

test('health endpoint responds ok', async () => {
  const { server, base } = await listen(makeApp());
  try {
    const res = await fetch(`${base}/api/health`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { status: 'ok' });
  } finally {
    server.close();
  }
});

test('adding values updates statistics', async () => {
  const { server, base } = await listen(makeApp());
  try {
    for (const value of [10, 20, 30]) {
      const res = await fetch(`${base}/api/values`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ value }),
      });
      assert.equal(res.status, 201);
    }
    const res = await fetch(`${base}/api/stats`);
    const body = await res.json();
    assert.deepEqual(body.values, [10, 20, 30]);
    assert.equal(body.stats.count, 3);
    assert.equal(body.stats.sum, 60);
    assert.equal(body.stats.mean, 20);
  } finally {
    server.close();
  }
});

test('rejects non-numeric input', async () => {
  const { server, base } = await listen(makeApp());
  try {
    const res = await fetch(`${base}/api/values`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value: 'not-a-number' }),
    });
    assert.equal(res.status, 400);
  } finally {
    server.close();
  }
});

test('clearing removes all values', async () => {
  const { server, base } = await listen(makeApp());
  try {
    await fetch(`${base}/api/values`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value: 5 }),
    });
    const res = await fetch(`${base}/api/values`, { method: 'DELETE' });
    const body = await res.json();
    assert.deepEqual(body.values, []);
    assert.equal(body.stats.count, 0);
  } finally {
    server.close();
  }
});
