import { useState } from "react";
import { TextInput } from "react-native";
import { useAppTheme } from "../theme/useAppTheme";
import { Box } from "./Box";
import { Text } from "./Text";

type Props = {
  label: string;
  placeholder: string;
  value: string;
  password?: boolean;
  errorMessage?: string;
  forgotPassword?: boolean;
  onChange: (text: string) => void;
};

export const Input = ({
  label,
  placeholder,
  value,
  password,
  errorMessage,
  forgotPassword,
  onChange,
}: Props) => {
  const { colors, textVariants, opacity } = useAppTheme();

  const [isFocused, setIsFocused] = useState<boolean>(false);

  const borderColor = errorMessage
    ? colors.error
    : isFocused
      ? colors.text
      : opacity.userItemButton;

  return (
    <Box gap="s6">
      <Text variant="bold20">{label}</Text>
      <Box
        width={"100%"}
        height={50}
        paddingHorizontal="s10"
        backgroundColor="white"
        borderWidth={1}
        borderRadius="b5"
        style={{ borderColor: borderColor }}
      >
        <TextInput
          style={{
            flexShrink: 1,
            height: "100%",
            ...textVariants.text16,
          }}
          placeholder={placeholder}
          placeholderTextColor={opacity.placeholder}
          value={value}
          secureTextEntry={password}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChangeText={onChange}
        />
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
          <Text variant="text15" color="error">
            {errorMessage}
          </Text>
        )}
        {forgotPassword && <Text variant="text14">Esqueceu a senha?</Text>}
      </Box>
    </Box>
  );
};
