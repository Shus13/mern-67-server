import z from "zod";

export const CreateCategorySchema = z.object({
    categoryName: z.string().min(2, "Name must have 2 characters").max(50, "Name must nit have more than 50 characters"),
    slug: z.string().min(2, "Name must have 2 characters").nonempty().nonoptional(),
    description: z.string().nonempty().nonoptional(),
})