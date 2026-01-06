import express from "express";
import router from "./routes.js";
import { createTable } from "./Controller/Serie.js";
const app = express();

app.use(express.json());
app.use(express.static('public')); 
app.use(router);

createTable();

app.listen(3000, () => {
  console.log("Servidor rodando! Acesse: http://localhost:3000");
});