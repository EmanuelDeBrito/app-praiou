import z from "zod";

export const resetPasswordSchema = z
  .object({
    password: z
      .string({ message: "Campo obrigatório" })
      .min(6, "Senha mínimo 6 caracteres"),
    confirmPassword: z
      .string({ message: "Campo obrigatório" })
      .min(6, "Senha mínimo 6 caracteres"),
  })
  .refine((data) => data.confirmPassword === data.password, {
    message: "As senhas tem que ser iguais",
    path: ["confirmPassword"],
  });

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
