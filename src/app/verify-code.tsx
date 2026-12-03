import { Box } from "@/ui/components/Box";
import { Container } from "@/ui/components/Container";
import { Icon } from "@/ui/components/Icon";
import { Logo } from "@/ui/components/Logo";
import { Text } from "@/ui/components/Text";
import { VerifyCodeForm } from "@/ui/containers/VerifyCodeForm/Verify-Code-Form";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { router } from "expo-router";
import { Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const VerifyCode = () => {
  const { colors, spacing } = useAppTheme();
  const { top } = useSafeAreaInsets();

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
        <VerifyCodeForm onSubmit={handleOnPress} />
      </Box>
    </Container>
  );
};

export default VerifyCode;
