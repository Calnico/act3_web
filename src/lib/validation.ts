import { z } from "zod";
export const purchaseSchema = z.object({
  bookId: z.number().int().positive(),
  quantity: z.number().int().min(1).max(20),
});
export const reservationSchema = z
  .object({
    spaceId: z.number().int().positive(),
    startsAt: z.iso.datetime(),
    endsAt: z.iso.datetime(),
  })
  .refine((v) => {
    const start = Date.parse(v.startsAt),
      duration = Date.parse(v.endsAt) - start;
    return start > Date.now() && duration >= 1800000 && duration <= 28800000;
  });
