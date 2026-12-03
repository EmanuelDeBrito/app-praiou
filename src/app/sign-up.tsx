import { Box } from "@/ui/components/Box";
import { Button } from "@/ui/components/Button";
import { Container } from "@/ui/components/Container";
import { Input } from "@/ui/components/Input";
import { Logo } from "@/ui/components/Logo";
import { Warning } from "@/ui/components/Warning";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const SignUpScreen = () => {
  const { colors } = useAppTheme();
  const { top, bottom } = useSafeAreaInsets();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleOnPress = () => {};

  return (
    <Container
      style={{
        paddingVertical: top,
        backgroundImage: `linear-gradient(90deg, ${colors.white}, ${colors.yellow2})`,
      }}
      scrollable
    >
      <Logo />
      <Box gap="s16" style={{ marginTop: -20 }}>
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
          <Button label="Criar Conta" onPress={handleOnPress} />
        </Box>
        <Box mt="s12" style={{ marginBottom: bottom }}>
          <Warning
            label="Já tem uma conta?"
            bold="Faça login"
            href="/sign-in"
          />
        </Box>
      </Box>
    </Container>
  );
};

export default SignUpScreen;
