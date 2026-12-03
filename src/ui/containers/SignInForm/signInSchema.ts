import { z } from "zod";

export const signInSchema = z.object({
  email: z.string({ message: "Email obrigatório" }).email("Email inválido"),
  password: z
    .string({ message: "Senha obrigatória" })
    .min(6, "Senha mínimo 6 caracteres"),
});
