import z from "zod";

export const commentSchema = z.object({
  content: z
    .string()
    .trim()
    .min(3, { error: "متن نظر را کامل بنویسید" })
    .max(1000, { error: "متن نظر حداکثر 1000 کاراکتر است" })
    .regex(/^[^a-zA-Z]+$/, "متن نظر باید فارسی باشد"),

  rating: z
    .number({ error: "به محصول امتیاز دهید." })
    .int("امتیاز باید عدد صحیح باشد"),
});
