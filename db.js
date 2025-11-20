const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// arquivo do banco (vai ser criado automaticamente)
const dbPath = path.join(__dirname, "database.db");

// conectar
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error("Erro ao conectar ao banco:", err);
  else console.log("SQLite conectado em:", dbPath);
});

// criar tabela
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS filmes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      sinopse TEXT,
      poster TEXT,
      nota INTEGER
    )
  `);
});

module.exports = db;
