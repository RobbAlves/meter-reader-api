import express from "express";
import { upload } from "./controllers/upload.controller";
import { confirm } from "./controllers/confirm.controller";
import { list } from "./controllers/list.controller";
import uploadMiddleware from "./middlewares/upload";

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static("src/uploads"));

app.get("/", (req, res) => {
  res.json({
    message: "API Meter Reader funcionando!",
  });
});

app.post(
  "/upload",
  uploadMiddleware.single("image"),
  upload
);

console.log("Rota /confirm registrada");
app.patch(
  "/confirm",
  confirm
);

app.get(
  "/:customer_code/list",
  list
);

export { app };