import { z } from "zod";

export const createCoffeeSchema = z.object({
    name: z.string().trim().min(1, { message: "Name is required" }),
    base_price: z
        .number({ error: "Base price is required" })
        .positive({ message: "Base price must be greater than 0" }),
    description: z.string().optional(),
    subcategory: z.string().optional(),
});

export type CreateCoffeeSchema = z.infer<typeof createCoffeeSchema>;

export const editCoffeeSchema = z.object({
    name: z.string().trim().min(1, { message: "Name is required" }),
    base_price: z
        .number({ error: "Base price is required" })
        .positive({ message: "Base price must be greater than 0" }),
    description: z.string().optional(),
    subcategory: z.string().optional(),
});

export type EditCoffeeSchema = z.infer<typeof editCoffeeSchema>;
