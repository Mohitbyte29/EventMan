import { email, z } from "zod"

const nameSchema = 
    z
    .string()
    .min(2, "Name must be at least 2 characters long")
    .max(50, "Name length should be less than 50")

const emailSchema = z
    .string()
    .email("Invalid email format")

const passwordSchema = z
    .string()
    .min(4, "password length should be more than 4")
    .max(8, "password length be should be less than 8")
    .regex(
        /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]/,
      "Password must contain at least one letter and one number"
    )

export const registerSchema = z.object({
    name: nameSchema,
    email: emailSchema,
    password: passwordSchema
})

export const loginSchema = z.object({
    email: emailSchema,
    password: passwordSchema
})


