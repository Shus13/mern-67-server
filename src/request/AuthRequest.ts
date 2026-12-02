import z from "zod";

export const RegisterDataSchema = z.object({
    fullName: z.string().min(2, "Name must have 2 characters").max(50, "Name must nit have more than 50 characters"),
    email: z.email().nonempty().nonoptional(),

    password: z.string().min(8, "Password must have at least 8 characters").max(32, "Password must be less than 32 characters")
    .regex(/[a-z]/, "Must include at least one small letter")
    .regex(/[A-Z]/, "Must include at least one capital letter")
    .regex(/[\d]/, "Must include at least one number")
    .regex(/[^a-zA-Z\d]/, "Password must include at least one special character").nonempty().nonoptional(),
    confirmPassword: z.string().nonempty().nonoptional(),

    role: z.enum(["seller", "customer"]).default('customer'),
    phone: z.string().min(10).max(15),
}).refine((val) => val.password === val.confirmPassword, {
    message: "Password and confirm password must be same",
    path: ['confirmPassword']
})

export const LoginDataSchema = z.object({
    email: z.email().nonempty().nonoptional(),
    password: z.string().nonempty().nonoptional()
})