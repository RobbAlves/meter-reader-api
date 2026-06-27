import { prisma } from "../lib/prisma";

export class ListService {
  async execute(customerCode: string, measureType?: "WATER" | "GAS") {
    const measures = await prisma.measure.findMany({
      where: {
        customerCode,
        ...(measureType && {
          measureType,
        }),
      },
      orderBy: {
        measureDatetime: "desc",
      },
    });

    if (measures.length === 0) {
      throw new Error("MEASURES_NOT_FOUND");
    }

    return {
      customer_code: customerCode,
      measures: measures.map((measure) => ({
        measure_uuid: measure.id,
        measure_datetime: measure.measureDatetime,
        measure_type: measure.measureType,
        has_confirmed: measure.hasConfirmed,
        image_url: measure.imageUrl,
      })),
    };
  }
}