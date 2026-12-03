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

const VerifyCode = () => {
  const { colors, spacing } = useAppTheme();
  const { top } = useSafeAreaInsets();

  const [code, setCode] = useState("");

  const handleOnPress = () => {
    router.navigate("/reset-password");
  };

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
          label="Código"
          placeholder="Digite o código enviado"
          number
          value={code}
          onChange={setCode}
        />
        <Box mt="s8">
          <Button label="Verificar Código" onPress={handleOnPress} />
        </Box>
      </Box>
    </Container>
  );
};

export default VerifyCode;
