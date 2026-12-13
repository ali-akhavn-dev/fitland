import z from "zod";

export const profileSchema = z
  .object({
    fullName: z
      .union([
        z
          .string()
          .trim()
          .min(2, { error: "نام باید حداقل دارای 2 حرف باشد" })
          .max(100, "نام نمی‌تواند بیشتر از 100 حرف داشته باشد")
          .regex(/^[^a-zA-Z]+$/, "لطفا نام خود را فارسی وارد کنید"),

        z.literal(""),
      ])
      .nullish(),

    nationalCode: z
      .union([
        z
          .string()
          .trim()
          .regex(/^\d{10}$/, "کدملی معتبر نمی‌باشد"),

        z.literal(""),
      ])
      .nullish(),

    email: z
      .union([
        z.string().trim().email({ error: "ایمیل معتبر نمی‌باشد" }),
        z.literal(""),
      ])
      .nullish(),

    mobile: z
      .union([
        z
          .string()
          .trim()
          .regex(/^09\d{9}$/, "شماره‌موبایل معتبر نمی‌باشد"),
        z.literal(""),
      ])
      .nullish(),

    gender: z
      .union([
        z.enum(["MALE", "FEMALE"], "لطفا جنسیت را انتخاب کنید"),
        z.literal(""),
      ])
      .nullish(),
  })
  .refine((body) => {
    const bodySize = new Map(Object.entries(body)).size;
    return bodySize > 0;
  }, "حداقل یک فیلد را تغییر دهید");
