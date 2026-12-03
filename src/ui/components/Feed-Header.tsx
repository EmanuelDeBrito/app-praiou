import { useAppTheme } from "@/ui/theme/useAppTheme";
import { Image, Pressable } from "react-native";
import { Box } from "./Box";
import { Text } from "./Text";

type Props = {
  label: string;
  image: number | string;
  onPress: () => void;
};

export const FeedHeader = ({ label, image, onPress }: Props) => {
  const { colors, spacing, borderRadii } = useAppTheme();

  return (
    <Pressable
      style={{
        gap: spacing.s16,
        paddingVertical: spacing.s20,
        backgroundColor: colors.background,
      }}
      onPress={onPress}
    >
      <Box
        flexDirection={"row"}
        alignItems={"center"}
        gap="s14"
        paddingHorizontal="s16"
      >
        <Image
          source={typeof image === "number" ? image : { uri: image }}
          style={{ width: 50, height: 50, borderRadius: borderRadii.rounded }}
          resizeMode="cover"
        />
        <Text variant="text18">{label}</Text>
      </Box>
      <Box width={"100%"} height={3} backgroundColor="text" opacity={0.1} />
    </Pressable>
  );
};
