import z from "zod";

export const sendEmailSchema = z.object({
  email: z
    .string({ message: "Campo obrigatório" })
    .email({ message: "Email inválido" }),
});

export type SendEmailFormData = z.infer<typeof sendEmailSchema>;
