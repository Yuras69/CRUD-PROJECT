import { z } from "zod"

export const formSchema = z.object({
  name: z
    .string()
    .min(4, "Name must be at least 4 characters.")
    .max(32, "Name must be at most 32 characters."),
  stock: z
    .coerce.number().min(0, "Stock must be at least 0."),
    solditems : z
    .coerce.number().min(0, "Sold items must be at least 0."),
    rating : z
    .coerce.number()
    .min(1, "Rating must be at least 1.")
    .max(5, "Rating must be at most 5."),
     description: z
    .string()
    .min(20, "Description must be at least 20 characters.")
    .max(100, "Description must be at most 100 characters."),
    variant : z
    .array(z.string())
    .min  (1, "At least one variant is required.")
    .max(10, "At most 10 variants are allowed.")
    .nonempty("Variants are required.")
})

export type FormSchemaType = z.infer<typeof formSchema>
export type FormOutputType = z.output<typeof formSchema>