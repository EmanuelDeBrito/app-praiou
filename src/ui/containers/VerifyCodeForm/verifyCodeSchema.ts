import z from "zod";

export const verifyCodeSchema = z.object({
  code: z
    .string({ message: "Campo obrigatório" })
    .min(6, "Mínimo 6 caracteres")
    .max(6, "Máximo 6 caracteres"),
});

export type VerifyCodeFormData = z.infer<typeof verifyCodeSchema>;
