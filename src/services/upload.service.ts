import { UploadBody } from "../schemas/upload.schema";
import { prisma } from "../lib/prisma";
import { readMeter } from "./gemini.service";
import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

export class UploadService {
  async execute(data: UploadBody & { uploadedFilePath?: string }) {
    const {
      image,
      customer_code,
      measure_datetime,
      measure_type,
      uploadedFilePath,
    } = data as any;

    // Diagnóstico: loga tamanho e trechos da string Base64 recebida
    try {
      console.log(`Received base64 image length=${image.length}`);
      console.log(`base64 start: ${image.slice(0,80)}`);
      console.log(`base64 end: ${image.slice(-80)}`);
    } catch (e) {
      console.log("Não foi possível logar Base64:", e);
    }

    // Se DEBUG_SAVE_BASE64=true, salva o Base64 bruto em src/uploads para inspeção
    if (process.env.DEBUG_SAVE_BASE64 === "true") {
      try {
        const uploadDir = path.resolve("src/uploads");
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
        const debugPath = path.join(uploadDir, `debug-${Date.now()}.b64`);
        fs.writeFileSync(debugPath, image, "utf8");
        console.log(`Base64 salvo em ${debugPath}`);
      } catch (e) {
        console.log("Falha ao salvar Base64 de debug:", e);
      }
    }

    // Normaliza Base64 para leitura e persistência quando necessário
    let cleanBase64 = image
      ? image.replace(/^data:image\/[a-zA-Z]+;base64,/, "").replace(/\s+/g, "")
      : "";

    if (cleanBase64.includes("...")) {
      throw new Error(
        "A string Base64 contém reticências ('...'). Envie a Base64 completa ou use multipart/form-data."
      );
    }

    // Lê a imagem usando o Gemini
    const measureValue = await readMeter(cleanBase64 || image);

    // Decide imageUrl: se o arquivo foi enviado via multer, use o nome salvo em uploads
    let imageUrl = "temporario";
    if (uploadedFilePath) {
      imageUrl = `/uploads/${path.basename(uploadedFilePath)}`;
    }

    // Se não veio uploadedFilePath (envio por JSON com Base64), persiste o arquivo gerado a partir da Base64
    if (!uploadedFilePath && cleanBase64) {
      try {
        const uploadDir = path.resolve("src/uploads");
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

        const buffer = Buffer.from(cleanBase64, "base64");
        if (buffer.length === 0) {
          throw new Error("A Base64 recebida é inválida ou vazia.");
        }

        // tenta detectar extensão simples via magic bytes
        let ext = "jpg";
        if (buffer.length >= 8 && buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) {
          ext = "png";
        } else if (buffer.length >= 2 && buffer[0] === 0xff && buffer[1] === 0xd8) {
          ext = "jpg";
        }

        const filename = `${Date.now()}.${ext}`;
        const filePath = path.join(uploadDir, filename);
        fs.writeFileSync(filePath, buffer);
        imageUrl = `/uploads/${filename}`;
        console.log(`Imagem salva em ${filePath}`);
      } catch (e) {
        console.log("Falha ao persistir Base64 como arquivo:", e);
        throw new Error(
          "Não foi possível gravar a imagem Base64. Verifique se a string está completa e válida."
        );
      }
    }

    // Salva no banco
    const measure = await prisma.measure.create({
      data: {
        imageUrl,
        customerCode: customer_code,
        measureDatetime: new Date(measure_datetime),
        measureType: measure_type,
        measureValue: Number(measureValue),
      },
    });

    return {
      image_url: measure.imageUrl,
      measure_value: measure.measureValue,
      measure_uuid: measure.id,
    };
  }
}