import { Request, Response } from "express";
import { ConfirmService } from "../services/confirm.service";

export async function confirm(req: Request, res: Response) {
  try {
    const { measure_uuid, confirmed_value } = req.body;

    const service = new ConfirmService();

    const response = await service.execute({
      measure_uuid,
      confirmed_value,
    });

    return res.status(200).json(response);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);

    switch (message) {
      case "INVALID_DATA":
        return res.status(400).json({
          error_code: "INVALID_DATA",
          error_description: "Dados inválidos.",
        });

      case "MEASURE_NOT_FOUND":
        return res.status(404).json({
          error_code: "MEASURE_NOT_FOUND",
          error_description: "Leitura não encontrada.",
        });

      case "CONFIRMATION_DUPLICATE":
        return res.status(409).json({
          error_code: "CONFIRMATION_DUPLICATE",
          error_description: "Leitura já confirmada.",
        });

      default:
        return res.status(500).json({
          error: "INTERNAL_ERROR",
          message,
        });
    }
  }
}