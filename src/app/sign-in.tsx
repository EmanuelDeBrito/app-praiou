import { useSignIn } from "@/domain/repositories/auth/operations/useSignIn";
import { Box } from "@/ui/components/Box";
import { Container } from "@/ui/components/Container";
import { Logo } from "@/ui/components/Logo";
import { Warning } from "@/ui/components/Warning";
import { SignInForm } from "@/ui/containers/SignInForm/Sign-In-Form";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const SignInScreen = () => {
  const { colors } = useAppTheme();
  const { top } = useSafeAreaInsets();
  const { signIn } = useSignIn();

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
      <Box gap="s16">
        <SignInForm onSubmit={handleOnPress} />
        <Box mt="s12">
          <Warning label="Não tem uma conta?" bold="Crie uma" href="/sign-up" />
        </Box>
      </Box>
    </Container>
  );
};

export default SignInScreen;
