import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';

/**
 * Minimal durable store for the dataset. Values persist to a JSON file so the
 * dashboard keeps its data across server restarts. This is intentionally tiny;
 * swap for a real database if the dataset grows.
 */
export class DataStore {
  constructor(filePath) {
    this.filePath = filePath;
    this.values = [];
    this.#load();
  }

  #load() {
    if (!this.filePath || !existsSync(this.filePath)) return;
    try {
      const raw = readFileSync(this.filePath, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        this.values = parsed.filter((v) => typeof v === 'number' && Number.isFinite(v));
      }
    } catch {
      // Corrupt or unreadable file: start from an empty dataset rather than crash.
      this.values = [];
    }
  }

  #persist() {
    if (!this.filePath) return;
    mkdirSync(dirname(this.filePath), { recursive: true });
    writeFileSync(this.filePath, JSON.stringify(this.values), 'utf8');
  }

  all() {
    return [...this.values];
  }

  add(value) {
    this.values.push(value);
    this.#persist();
    return value;
  }

  clear() {
    this.values = [];
    this.#persist();
  }
}
