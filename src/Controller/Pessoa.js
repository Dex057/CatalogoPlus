import { openDb } from "../config_database.js";

export async function createTable() {
  openDb().then((db) => {
    db.exec(
      "CREATE TABLE IF NOT EXISTS pessoa (id INTEGER PRIMARY KEY, nome TEXT, idade INTEGER)"
    );
  });
}

export async function insertPessoa(req, res) {
  let pessoa = req.body;

  openDb().then((db) => {
    db.run("INSERT INTO pessoa(nome, idade) VALUES(?, ?)", [
      pessoa.nome,
      pessoa.idade,
    ]);
  });

  res.json({
    statusCode: 201,
  });
}

export async function selectPessoa(req, res) {
  openDb().then((db) => {
    db.all("SELECT * FROM pessoa").then((pessoas) => res.json(pessoas));
  });
}

export async function selectPessoaById(req, res) {
  const id = req.params.id;

  openDb().then((db) => {
    db.get("SELECT * FROM pessoa WHERE id = ?", [id]).then((pessoa) =>
      res.json(pessoa)
    );
  });
}

export async function updatePessoa(req, res) {
  const id = req.params.id;
  let pessoa = req.body;

  openDb().then((db) => {
    db.run("UPDATE pessoa SET nome = ?, idade = ? WHERE id = ?", [
      pessoa.nome,
      pessoa.idade,
      id,
    ]);
  });

  res.json({
    statusCode: 200,
  });
}

export async function deletePessoa(req, res) {
  const id = req.params.id;

  openDb().then((db) => {
    db.run("DELETE FROM pessoa WHERE id = ?", [id]);
  });

  res.json({
    statusCode: 200,
  });
}
