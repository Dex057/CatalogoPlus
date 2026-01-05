import express from "express";
import router from "./routes.js";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(express.static('public'));
app.use('/bulma', express.static(path.join(__dirname, '..', 'node_modules', 'bulma', 'css')));
app.use(router);

app.listen(3000, () => {
  console.log("Server Running..");
});
