import { useSignIn } from "@/domain/repositories/auth/operations/useSignIn";
import { Container } from "@/ui/components/Container";
import { Logo } from "@/ui/components/Logo";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const SignInScreen = () => {
  const { colors } = useAppTheme();
  const { top } = useSafeAreaInsets();
  const { signIn } = useSignIn();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleOnPress = () => {
    signIn({ email, password });
  };

  return (
    <Container
      style={{
        paddingVertical: top,
        backgroundImage: `linear-gradient(90deg, ${colors.white}, ${colors.yellow2})`,
      }}
    >
      <Logo />
    </Container>
  );
};

export default SignInScreen;
