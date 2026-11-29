import { Box } from "@/components/Box";
import { Text } from "@/components/Text";
import { useAppTheme } from "@/theme/useAppTheme";
import { ScrollView } from "react-native";

type Props = {
  label: string;
};

export const ProfileGallery = ({ label }: Props) => {
  const { spacing } = useAppTheme();

  return (
    <Box gap="s10" paddingHorizontal="s16">
      <Text variant="bold20">{label}</Text>
      <ScrollView
        contentContainerStyle={{ gap: spacing.s10 }}
        showsHorizontalScrollIndicator={false}
        horizontal
      ></ScrollView>
    </Box>
  );
};
