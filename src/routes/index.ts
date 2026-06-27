import { Router } from "express";
import uploadRoutes from "./upload.routes";
import { confirm } from "../controllers/confirm.controller";

const router = Router();

router.use(uploadRoutes);

router.patch("/confirm", confirm);

router.get("/", (req, res) => {
  res.json({
    message: "API Meter Reader funcionando!",
  });
});

export default router;