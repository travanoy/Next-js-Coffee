import z from "zod"

export const loginSchema = z.object({
    email: z.string().email({ message: "Enter a valid email" }),
    password: z.string().min(8, { message: "Password must be at least 8 characters" }),
})

export type LoginSchema = z.infer<typeof loginSchema>

export const registerSchema = loginSchema.extend({
    name: z.string().min(1, { message: "Name is required" }),
    confirmPassword: z.string().min(8, { message: "Confirm your password" }),
}).refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
})

export type RegisterSchema = z.infer<typeof registerSchema>
