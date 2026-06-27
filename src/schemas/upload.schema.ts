import { z } from "zod";

export const uploadSchema = z.object({
  image: z.string().min(1, "A imagem é obrigatória."),

  customer_code: z.string().min(1, "O código do cliente é obrigatório."),

  // aceita string ou Date, e valida se é uma data válida
  measure_datetime: z.union([
    z.string().refine((val) => !isNaN(Date.parse(val)), {
      message: "Data inválida, use formato ISO (ex: 2026-06-25T18:30:00.000Z).",
    }),
    z.date()
  ]),

  measure_type: z.enum(["WATER", "GAS"]),
});

export type UploadBody = z.infer<typeof uploadSchema>;
