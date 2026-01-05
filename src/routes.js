import { Router } from "express";
import express from "express";
import {
  createTable,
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

// CREATE
router.post("/serie", insertSerie);

// READ
router.get("/serie", selectSerie);
router.get("/serie/:id", selectSerieById);

//UPDATE
router.put("/serie/:id", updateSerie);

//DELETE
router.delete("/serie/:id", deleteSerie);

export default router;
