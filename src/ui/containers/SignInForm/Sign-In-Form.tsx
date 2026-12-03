import { Box } from "@/ui/components/Box";
import { Button } from "@/ui/components/Button";
import { Input } from "@/ui/components/Input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { SignInFormData, signInSchema } from "./signInSchema";

type Props = {
  onSubmit: (data: SignInFormData) => void;
};

export const SignInForm = ({ onSubmit }: Props) => {
  const { control, handleSubmit } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  });

  return (
    <Box gap="s4">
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
            forgotPassword
            value={field.value}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <Box mt="s8">
        <Button label="Login" onPress={handleSubmit(onSubmit)} />
      </Box>
    </Box>
  );
};
