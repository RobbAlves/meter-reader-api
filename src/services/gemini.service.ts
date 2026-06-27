import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function readMeter(base64Image: string): Promise<string> {
  let cleanBase64 = base64Image.replace(
    /^data:image\/[a-zA-Z]+;base64,/,
    ""
  );

  cleanBase64 = cleanBase64
    .replace(/\s+/g, "")
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  while (cleanBase64.length % 4 !== 0) {
    cleanBase64 += "=";
  }

  console.log("===== IMAGEM =====");
  console.log("Base64:", cleanBase64.length, "caracteres");

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64,
            },
          },
          {
            text: `
Você é um OCR.

Leia TODOS os dígitos do visor do medidor.

Responda apenas com os números.

Exemplo:
12345

Se não conseguir ler, responda exatamente:
ERRO
`,
          },
        ],
      },
    ],
  });

  console.log("\n========== RESPOSTA COMPLETA ==========");
  console.dir(response, { depth: null });

  console.log("\n========== RESPONSE.TEXT ==========");
  console.log(response.text);

  const text = response.text?.trim() ?? "";

  if (!text || text === "ERRO") {
    throw new Error("Gemini não conseguiu ler o medidor.");
  }

  const numero = text.replace(/\D/g, "");

  console.log("\n========== NUMERO EXTRAIDO ==========");
  console.log(numero);

  return numero;
}