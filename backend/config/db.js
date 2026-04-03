const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

let dbInstance = null;

const initDb = async () => {
    if (!dbInstance) {
        dbInstance = await open({
            filename: path.join(__dirname, '..', 'database.sqlite'),
            driver: sqlite3.Database
        });
        // Enable foreign keys in SQLite
        await dbInstance.run('PRAGMA foreign_keys = ON;');
    }
    return dbInstance;
};

// Wrapper object to mimic promise-based syntax without completely rewriting every route handler
const db = {
    all: async (sql, params) => { const conn = await initDb(); return conn.all(sql, params); },
    run: async (sql, params) => { const conn = await initDb(); return conn.run(sql, params); },
    get: async (sql, params) => { const conn = await initDb(); return conn.get(sql, params); },
    exec: async (sql) => { const conn = await initDb(); return conn.exec(sql); }
};

module.exports = db;
