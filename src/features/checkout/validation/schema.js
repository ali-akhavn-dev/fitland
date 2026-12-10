import z from "zod";

export const addressSchema = z.object({
  provinceId: z.string().trim().min(1, "استان را انتخاب کنید"),

  cityId: z.string().trim().min(1, "شهر را انتخاب کنید"),

  address: z
    .string()
    .trim()
    .min(10, "آدرس حداقل باید شامل 10 حرف باشد")
    .regex(/^[^a-zA-Z]+$/, "آدرس را فارسی بنویسید"),

  plaque: z
    .string()
    .trim()
    .min(1, "پلاک را وارد کنید")
    .regex(/^\d+$/, "پلاک فقط میتواند شامل اعداد باشد"),

  unit: z.union([
    z.string().trim().regex(/^\d+$/, "واحد فقط میتواند شامل اعداد باشد"),
    z.literal(""),
  ]),

  postalCode: z
    .string()
    .trim()
    .min(1, "کدپستی را وارد کنید")
    .regex(/^[13456789]{5}\d{5}$/, "کدپستی معتبر نمی‌باشد"),

  recipientName: z
    .string()
    .trim()
    .min(3, { error: "نام و نام خانوادگی معتبر نمی‌باشد" })
    .max(30, { error: "نام نمی‌تواند بیشتر از 30 حرف باشد" })
    .regex(/^[^a-zA-Z]+$/, "نام و نام‌خانوادگی باید فارسی باشد"),

  recipientMobile: z
    .string()
    .trim()
    .min(1, "شماره‌موبایل را وارد کنید")
    .regex(/^09\d{9}$/, { error: "شماره‌ موبایل معتبر نمی‌باشد" }),

  latitude: z.number().optional(),

  longitude: z.number().optional(),

  isDefault: z.boolean(),
});
