const express = require("express");
const app = express();
const db = require("./db");

app.use(express.json());
app.use(express.static("public"));

/* ============================
      CRIAR FILME (POST)
   ============================ */
app.post("/api/filmes", (req, res) => {
  try {
    console.log("POST /api/filmes - body recebido:", req.body);

    const { titulo, sinopse, nota, poster } = req.body || {};

    if (!titulo || !sinopse) {
      console.warn("POST /api/filmes - título ou sinopse faltando:", { titulo, sinopse });
      return res.status(400).json({ error: "Título e sinopse são obrigatórios" });
    }

    const notaVal = (nota === undefined || nota === null || nota === "") ? null : Number(nota);
    const posterVal = poster ? String(poster).trim() : null;

    const sql = "INSERT INTO filmes (titulo, sinopse, poster, nota) VALUES (?, ?, ?, ?)";
    const params = [titulo, sinopse, posterVal, notaVal];

    db.run(sql, params, function(err) {
      if (err) {
        console.error("Erro SQL ao inserir filme:", err);
        console.error("SQL:", sql);
        console.error("Params:", params);
        return res.status(500).json({ error: "Erro interno ao salvar filme" });
      }

      console.log("Filme inserido com id:", this.lastID);
      res.status(201).json({ id: this.lastID });
    });

  } catch (err) {
    console.error("Erro inesperado na rota POST /api/filmes:", err);
    res.status(500).json({ error: "Erro interno" });
  }
});


/* ============================
      LISTAR FILMES (GET)
   ============================ */
app.get("/api/filmes", (req, res) => {
  db.all("SELECT * FROM filmes", [], (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao buscar filmes" });
    }
    res.json(rows);
  });
});

/* ============================
      DELETAR FILME (DELETE)
   ============================ */
app.delete("/api/filmes/:id", (req, res) => {
  const id = req.params.id;

  db.run("DELETE FROM filmes WHERE id = ?", [id], function(err) {
    if (err) return res.status(500).json({ error: err.message });

    res.json({ deleted: this.changes > 0 });
  });
});

/* ============================
          SERVIDOR
   ============================ */
app.listen(3000, "0.0.0.0", () => {
  console.log("Servidor rodando em http://localhost:3000");
});
