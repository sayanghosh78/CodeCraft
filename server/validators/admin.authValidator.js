import { email, z } from "zod";

const emailSchema = z
    .string()
    .trim()
    .email("Enter a valid email address")
    .transform((val) => val.toLowerCase())


export const signupSchema = z.object({
    name: z.string().trim().min(2, "Name must contain at least 2 characters").max(80),
    email: emailSchema,
    phoneNo: z.string().min(10, "Phone no must be 10 digit").max(10),
    password: z.string().min(6, "Password must contain at least 6 characters").max(72),
}).strict()

export const loginSchema = z.object({
    email: emailSchema,
    password: z.string().min(1, "Password is required").max(72),
}).strict()