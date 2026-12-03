import { Box } from "@/ui/components/Box";
import { Button } from "@/ui/components/Button";
import { Input } from "@/ui/components/Input";
import { useState } from "react";

type Props = {
  onSubmit: () => void;
};

export const SignUpForm = ({ onSubmit }: Props) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <Box>
      <Input
        label="Nome"
        placeholder="Digite seu nome"
        autoCapitalize="words"
        value={name}
        onChange={setName}
      />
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
      />
      <Input
        label="Confirmar Senha"
        placeholder="Digite sua senha novamente"
        value={confirmPassword}
        onChange={setConfirmPassword}
        password
      />
      <Box mt="s14">
        <Button label="Criar Conta" onPress={onSubmit} />
      </Box>
    </Box>
  );
};
