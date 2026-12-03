import { Box } from "@/ui/components/Box";
import { Button } from "@/ui/components/Button";
import { Input } from "@/ui/components/Input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { VerifyCodeFormData, verifyCodeSchema } from "./verifyCodeSchema";

type Props = {
  onSubmit: (data: VerifyCodeFormData) => void;
};

export const VerifyCodeForm = ({ onSubmit }: Props) => {
  const { control, handleSubmit } = useForm<VerifyCodeFormData>({
    resolver: zodResolver(verifyCodeSchema),
  });

  return (
    <Box gap="s4">
      <Controller
        control={control}
        name="code"
        render={({ field, fieldState }) => (
          <Input
            label="Código"
            placeholder="Digite o código enviado"
            number
            value={field.value}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <Box mt="s8">
        <Button label="Verificar Código" onPress={handleSubmit(onSubmit)} />
      </Box>
    </Box>
  );
};
