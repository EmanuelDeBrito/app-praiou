import { Box } from "@/ui/components/Box";
import { Button } from "@/ui/components/Button";
import { Container } from "@/ui/components/Container";
import { Icon } from "@/ui/components/Icon";
import { Input } from "@/ui/components/Input";
import { Logo } from "@/ui/components/Logo";
import { Text } from "@/ui/components/Text";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ResetPassword = () => {
  const { colors, spacing } = useAppTheme();
  const { top } = useSafeAreaInsets();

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
      <Pressable onPress={router.back} style={{ marginTop: spacing.s20 }}>
        <Icon name="arrow-back" size={32} />
      </Pressable>
      <Logo />
      <Box gap="s16">
        <Text variant="title40">Redefinir Senha</Text>
        <Input
          label="Nova Senha"
          placeholder="Digite sua senha"
          value={password}
          onChange={setPassword}
          password
        />
        <Input
          label="Confirmar Nova Senha"
          placeholder="Digite sua senha novamente"
          value={confirmPassword}
          onChange={setConfirmPassword}
          password
        />
        <Box mt="s8">
          <Button label="Redefinir Senha" onPress={handleOnPress} />
        </Box>
      </Box>
    </Container>
  );
};

export default ResetPassword;
