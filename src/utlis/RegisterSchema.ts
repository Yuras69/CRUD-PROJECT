import { z } from "zod"

export const registerSchema = z.object({
  name: z
    .string()
    .min(4, "Name must be at least 4 characters.")
    .max(32, "Name must be at most 32 characters."),

  email: z
    .string()
    .email("Invalid email address.")
    .min(4, "Email must be at least 4 characters.")
    .max(32, "Email must be at most 32 characters."),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(32, "Password must be at most 32 characters."),

  confirmPassword: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(32, "Password must be at most 32 characters.")

})


export const registerSchemaWithRefine = registerSchema.refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  }
)

export type RegisterFormSchemaType = z.infer<typeof registerSchemaWithRefine>
export type RegisterFormOutputType = z.output<typeof registerSchemaWithRefine>
