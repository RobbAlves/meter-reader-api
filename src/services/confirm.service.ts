import { prisma } from "../lib/prisma";

interface ConfirmRequest {
  measure_uuid: string;
  confirmed_value: number;
}

export class ConfirmService {
  async execute({
    measure_uuid,
    confirmed_value,
  }: ConfirmRequest) {
    if (!measure_uuid || confirmed_value === undefined) {
      throw new Error("INVALID_DATA");
    }

    const measure = await prisma.measure.findUnique({
      where: {
        id: measure_uuid,
      },
    });

    if (!measure) {
      throw new Error("MEASURE_NOT_FOUND");
    }

    if (measure.hasConfirmed) {
      throw new Error("CONFIRMATION_DUPLICATE");
    }

    await prisma.measure.update({
      where: {
        id: measure_uuid,
      },
      data: {
        measureValue: Number(confirmed_value),
        hasConfirmed: true,
      },
    });

    return {
      success: true,
    };
  }
}