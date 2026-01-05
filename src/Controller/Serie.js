import { openDb } from "../config_database.js";

export async function createTable() {
  openDb().then((db) => {
    db.exec(
      "CREATE TABLE IF NOT EXISTS serie (id INTEGER PRIMARY KEY, nome TEXT, url TEXT, nota INTEGER)"
    );
  });
}

export async function insertSerie(req, res) {
  let serie = req.body;

  openDb().then((db) => {
    db.run("INSERT INTO serie(nome, url, nota) VALUES(?, ?, ?)", [
      serie.nome,
      serie.url,
      serie.nota,
    ]);
  });

  res.json({
    statusCode: 201,
  });
}

export async function selectSerie(req, res) {
  openDb().then((db) => {
    db.all("SELECT * FROM serie").then((series) => res.json(series));
  });
}

export async function selectSerieById(req, res) {
  const id = req.params.id;

  openDb().then((db) => {
    db.get("SELECT * FROM serie WHERE id = ?", [id]).then((serie) =>
      res.json(serie)
    );
  });
}

export async function updateSerie(req, res) {
  const id = req.params.id;
  let serie = req.body;

  openDb().then((db) => {
    db.run("UPDATE pessoa SET nome = ?, url = ?, nota = ? WHERE id = ?", [
      serie.nome,
      serie.url,
      serie.nota,
      id,
    ]);
  });

  res.json({
    statusCode: 200,
  });
}

export async function deleteSerie(req, res) {
  const id = req.params.id;

  openDb().then((db) => {
    db.run("DELETE FROM serie WHERE id = ?", [id]);
  });

  res.json({
    statusCode: 200,
  });
}
