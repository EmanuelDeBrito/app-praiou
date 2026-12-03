import { Box } from "@/ui/components/Box";
import { Button } from "@/ui/components/Button";
import { Input } from "@/ui/components/Input";
import { useState } from "react";

type Props = {
  onSubmit: () => void;
};

export const SignInForm = ({ onSubmit }: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <Box>
      <Input
        label="Email"
        placeholder="Digite seu email"
        email
        value={email}
        onChange={setEmail}
      />
      <Input
        label="Senha"
        placeholder="Digite sua senha"
        value={password}
        onChange={setPassword}
        password
        forgotPassword
      />
      <Box mt="s8">
        <Button label="Login" onPress={onSubmit} />
      </Box>
    </Box>
  );
};
