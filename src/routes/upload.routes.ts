import { Router } from "express";
import multerUpload from "../middlewares/upload";
import { upload } from "../controllers/upload.controller";

const router = Router();

router.post(
  "/upload",
  multerUpload.single("image"),
  upload
);

export default router;