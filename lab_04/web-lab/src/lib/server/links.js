import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('links.sqlite');

db.exec(`
    CREATE TABLE IF NOT EXISTS links (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    url TEXT NOT NULL
)`);

const list = db.prepare('SELECT id, title, url FROM links ORDER BY id');
const insert = db.prepare(`INSERT INTO links (title, url) VALUES (?, ?)
RETURNING id, title, url`);

export function listLinks() {
    return list.all();
}
/** @param {string} title @param {string} url */
export function addLink(title, url) {
    return insert.get(title, url);
}
