import { z } from "zod";

export const todoValidation = z.object({
  id: z.string(),
  task: z.string(),
  priority: z.number(),
});
