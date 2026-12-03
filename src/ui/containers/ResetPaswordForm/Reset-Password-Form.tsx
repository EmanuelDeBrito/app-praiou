import { Box } from "@/ui/components/Box";
import { Button } from "@/ui/components/Button";
import { Input } from "@/ui/components/Input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  ResetPasswordFormData,
  resetPasswordSchema,
} from "./resetPasswordSchema";

type Props = {
  onSubmit: (data: ResetPasswordFormData) => void;
};

export const ResetPasswordForm = ({ onSubmit }: Props) => {
  const { control, handleSubmit } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  return (
    <Box gap="s4">
      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <Input
            label="Nova Senha"
            placeholder="Digite sua senha"
            password
            value={field.value}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="confirmPassword"
        render={({ field, fieldState }) => (
          <Input
            label="Confirmar Nova Senha"
            placeholder="Digite sua senha novamente"
            password
            value={field.value}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <Box mt="s8">
        <Button label="Redefinir Senha" onPress={handleSubmit(onSubmit)} />
      </Box>
    </Box>
  );
};
