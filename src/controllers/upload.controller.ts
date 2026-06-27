import { Request, Response } from "express";
import { uploadSchema, UploadBody } from "../schemas/upload.schema";
import { UploadService } from "../services/upload.service";

export async function upload(req: Request, res: Response) {
  try {
    // Garante que body seja sempre um objeto
    const body: any = { ...(req.body || {}) };

    if (req.file) {
      // Converte o arquivo recebido para Base64
      body.image = req.file.buffer.toString("base64");

      console.log("Base64 length:", body.image.length);
    }

    const result = uploadSchema.safeParse(body as UploadBody);

    if (!result.success) {
      return res.status(400).json({
        error_code: "INVALID_DATA",
        error_description: result.error.issues,
      });
    }

    const service = new UploadService();

    const response = await service.execute(result.data);

    return res.status(200).json(response);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);

    return res.status(500).json({
      error: "INTERNAL_ERROR",
      message: msg,
    });
  }
}