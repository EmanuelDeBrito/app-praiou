import { Box } from "@/ui/components/Box";
import { Button } from "@/ui/components/Button";
import { Container } from "@/ui/components/Container";
import { Icon } from "@/ui/components/Icon";
import { Input } from "@/ui/components/Input";
import { Logo } from "@/ui/components/Logo";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const VerifyEmail = () => {
  const { colors, spacing } = useAppTheme();
  const { top } = useSafeAreaInsets();

  const [email, setEmail] = useState("");

  const handleOnPress = () => {};

  return (
    <Container
      style={{
        paddingVertical: top,
        backgroundImage: `linear-gradient(90deg, ${colors.white}, ${colors.yellow2})`,
      }}
    >
      <Pressable onPress={router.back} style={{ marginTop: spacing.s20 }}>
        <Icon name="arrow-back" size={32} />
      </Pressable>
      <Logo />
      <Box gap="s16" style={{ marginTop: -20 }}>
        <Input
          label="Email"
          placeholder="Digite seu email"
          email
          value={email}
          onChange={setEmail}
        />
        <Box mt="s14">
          <Button label="Enviar Código" onPress={handleOnPress} />
        </Box>
      </Box>
    </Container>
  );
};

export default VerifyEmail;
