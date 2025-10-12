import z from "zod";

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(5),
});

type LoginSchema = z.infer<typeof loginSchema>;

export { loginSchema, type LoginSchema };
