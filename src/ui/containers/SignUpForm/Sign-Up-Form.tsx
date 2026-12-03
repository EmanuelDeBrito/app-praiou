import { Box } from "@/ui/components/Box";
import { Button } from "@/ui/components/Button";
import { Input } from "@/ui/components/Input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { SignUpFormData, signUpSchema } from "./signUpSchema";

type Props = {
  onSubmit: (data: SignUpFormData) => void;
};

export const SignUpForm = ({ onSubmit }: Props) => {
  const { control, handleSubmit } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });

  return (
    <Box gap="s4">
      <Controller
        control={control}
        name="name"
        render={({ field, fieldState }) => (
          <Input
            label="Nome"
            placeholder="Digite seu nome"
            autoCapitalize="words"
            value={field.value}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <Input
            label="Email"
            placeholder="Digite seu email"
            email
            value={field.value}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <Input
            label="Senha"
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
            label="Confirmar Senha"
            placeholder="Digite sua senha novamente"
            password
            value={field.value}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <Box mt="s14">
        <Button label="Criar Conta" onPress={handleSubmit(onSubmit)} />
      </Box>
    </Box>
  );
};
