import { z } from "zod"

const formSchema = z.object({
  name: z
    .string()
    .min(4, "Name must be at least 4 characters.")
    .max(32, "Name must be at most 32 characters."),
  stock: z
    .number().positive("Stock must be a positive number."),
    solditems : z
    .number().positive("Sold items must be a positive number."),
    rating : z
    .float32("Rating must be a float number.")
    .min(1, "Rating must be at least 1.")
    .max(5, "Rating must be at most 5."),
     description: z
    .string()
    .min(20, "Description must be at least 20 characters.")
    .max(100, "Description must be at most 100 characters."),
    variant : z
    .array(z.string())
})