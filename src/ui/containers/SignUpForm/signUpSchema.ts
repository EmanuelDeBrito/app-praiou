import z from "zod";

export const signUpSchema = z
  .object({
    name: z.string({ message: "Campo obrigatório" }).min(3),
    email: z
      .string({ message: "Campo obrigatório" })
      .email({ message: "Email inválido" }),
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

export type SignUpFormData = z.infer<typeof signUpSchema>;
