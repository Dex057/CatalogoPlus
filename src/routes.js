import { Router } from "express";
import {
  insertSerie,
  selectSerie,
  selectSerieById,
  updateSerie,
  deleteSerie,
} from "./Controller/Serie.js";
import path from 'path';
import { fileURLToPath } from 'url';

const router = Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "lista.html"));
});

router.get("/form", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "form.html"));
});

router.post("/serie", insertSerie);      // Criar
router.get("/serie", selectSerie);       // Listar
router.get("/serie/:id", selectSerieById); // Pegar um
router.put("/serie/:id", updateSerie);   // Atualizar
router.delete("/serie/:id", deleteSerie);// Deletar

export default router;