import Database from 'better-sqlite3';

function createDatabase(): Database.Database {
  const dbPath = process.env.SQLITE_DB_PATH || 'db.sqlite';

  try {
    return new Database(dbPath);
  } catch {
    // Fall back to Node's built-in node:sqlite when native bindings are unavailable.
    const { DatabaseSync } = require('node:sqlite') as {
      DatabaseSync: new (path: string) => unknown;
    };
    return new DatabaseSync(dbPath) as unknown as Database.Database;
  }
}

const db = createDatabase();

export default db;
