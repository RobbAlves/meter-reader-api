import { Request, Response } from "express";
import { ListService } from "../services/list.service";

export async function list(req: Request, res: Response) {
  try {
    const { customer_code } = req.params;
    const { measure_type } = req.query;

    if (
      measure_type &&
      measure_type !== "WATER" &&
      measure_type !== "GAS"
    ) {
      return res.status(400).json({
        error_code: "INVALID_TYPE",
        error_description: "Tipo de medição inválido.",
      });
    }

    const service = new ListService();

    const response = await service.execute(
      customer_code,
      measure_type as "WATER" | "GAS" | undefined
    );

    return res.status(200).json(response);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";

    if (msg === "MEASURES_NOT_FOUND") {
      return res.status(404).json({
        error_code: "MEASURES_NOT_FOUND",
        error_description: "Nenhuma leitura encontrada.",
      });
    }

    return res.status(500).json({
      error: "INTERNAL_ERROR",
    });
  }
}