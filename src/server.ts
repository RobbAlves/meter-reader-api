import dotenv from "dotenv";
dotenv.config();

import { app } from "./app";
import listEndpoints from "express-list-endpoints";

console.log(listEndpoints(app));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});