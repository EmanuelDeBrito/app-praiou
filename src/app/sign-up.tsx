import { Box } from "@/ui/components/Box";
import { Container } from "@/ui/components/Container";
import { Logo } from "@/ui/components/Logo";
import { Warning } from "@/ui/components/Warning";
import { SignUpForm } from "@/ui/containers/SignUpForm/Sign-Up-Form";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const SignUpScreen = () => {
  const { colors } = useAppTheme();
  const { top, bottom } = useSafeAreaInsets();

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
        <SignUpForm onSubmit={handleOnPress} />
        <Box mt="s8" style={{ marginBottom: bottom }}>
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
