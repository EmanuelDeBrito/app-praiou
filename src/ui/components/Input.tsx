import { Link } from "expo-router";
import { useState } from "react";
import { Pressable, TextInput } from "react-native";
import { useAppTheme } from "../theme/useAppTheme";
import { Box } from "./Box";
import { Icon } from "./Icon";
import { Text } from "./Text";

type Props = {
  label: string;
  placeholder: string;
  value: string;
  email?: boolean;
  password?: boolean;
  number?: boolean;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  errorMessage?: string;
  forgotPassword?: boolean;
  onChange: (text: string) => void;
};

export const Input = ({
  label,
  placeholder,
  value,
  email,
  password,
  number,
  autoCapitalize = "none",
  errorMessage,
  forgotPassword,
  onChange,
}: Props) => {
  const { colors, spacing, textVariants, opacity } = useAppTheme();

  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const borderColor = errorMessage
    ? colors.error
    : isFocused
      ? colors.text
      : opacity.userItemButton;

  return (
    <Box gap="s6">
      <Text variant="bold20">{label}</Text>
      <Box
        flexDirection="row"
        alignItems="center"
        width={"100%"}
        height={50}
        paddingHorizontal="s14"
        backgroundColor="white"
        borderWidth={1}
        borderRadius="b5"
        style={{ borderColor: borderColor }}
      >
        <TextInput
          style={{
            flexShrink: 1,
            flex: 1,
            height: "100%",
            ...textVariants.text16,
          }}
          placeholder={placeholder}
          placeholderTextColor={opacity.placeholder}
          value={value}
          keyboardType={
            email ? "email-address" : number ? "numeric" : "default"
          }
          autoCapitalize={autoCapitalize}
          secureTextEntry={showPassword ? false : password}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChangeText={onChange}
        />
        {password && (
          <Pressable
            style={{ marginLeft: spacing.s6 }}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Icon
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={24}
            />
          </Pressable>
        )}
      </Box>
      <Box
        flexDirection="row"
        justifyContent={
          errorMessage && errorMessage ? "space-between" : "flex-end"
        }
        alignItems="center"
        width="100%"
      >
        {errorMessage && (
          <Text variant="text15" color="error" paddingLeft="s2">
            {errorMessage}
          </Text>
        )}
        {forgotPassword && (
          <Link href="/send-email" asChild>
            <Text variant="underline14">Esqueceu a senha?</Text>
          </Link>
        )}
      </Box>
    </Box>
  );
};
