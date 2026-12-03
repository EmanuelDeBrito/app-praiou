import z from "zod";

export const signInSchema = z.object({
  email: z
    .string({ message: "Campo obrigatório" })
    .email({ message: "Email inválido" }),
  password: z
    .string({ message: "Campo obrigatório" })
    .min(6, "Senha mínimo 6 caracteres"),
});

export type SignInFormData = z.infer<typeof signInSchema>;
