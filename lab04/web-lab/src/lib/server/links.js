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

/** @param {number} id */
export function getLink(id) {
    const get = db.prepare('SELECT id, title, url FROM links WHERE id = ?');
    return get.get(id);
}

/** @param {number} id */
export function deleteLink(id) {
    const del = db.prepare('DELETE FROM links WHERE id = ?');
    return del.run(id);
}

/** @param {number} id @param {string} title @param {string} url */
export function editLink(id, title, url) {
    const update = db.prepare('UPDATE links SET title = ?, url = ? WHERE id = ?');
    return update.run(title, url, id);
}

export function getLinksCount() {
    const count = db.prepare('SELECT COUNT(*) as count FROM links');
    return count.get() ? count.get() : { count: 0 };
}

export function getRandomLink() {
    const randomLink = db.prepare('SELECT id, title, url FROM links ORDER BY RANDOM() LIMIT 1');
    return randomLink.get();
}
