import { Box } from "@/ui/components/Box";
import { Button } from "@/ui/components/Button";
import { Input } from "@/ui/components/Input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { SendEmailFormData, sendEmailSchema } from "./sendEmailSchema";

type Props = {
  onSubmit: (data: SendEmailFormData) => void;
};

export const SendEmailForm = ({ onSubmit }: Props) => {
  const { control, handleSubmit } = useForm<SendEmailFormData>({
    resolver: zodResolver(sendEmailSchema),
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
      <Box mt="s8">
        <Button label="Enviar Código" onPress={handleSubmit(onSubmit)} />
      </Box>
    </Box>
  );
};
