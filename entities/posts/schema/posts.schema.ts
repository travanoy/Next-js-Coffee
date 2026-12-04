import { z } from "zod";

export const createPostSchema = z.object({
    title: z.string().min(1, { message: "Title is required" }),
    body: z.string().min(1, { message: "Body is required" }),
})

export type CreatePostSchema = z.infer<typeof createPostSchema>;

export const editPostSchema = z.object({
    title: z.string().min(1, { message: "Title is required" }),
    body: z.string().min(1, { message: "Body is required" }),
})

export type EditPostSchema = z.infer<typeof editPostSchema>;
