import { Box } from "@/components/Box";
import { Container } from "@/components/Container";
import { IconButton } from "@/components/Icon-Button";
import { useAppTheme } from "@/theme/useAppTheme";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const GalleryScreen = () => {
  const { spacing } = useAppTheme();
  const { top } = useSafeAreaInsets();

  return (
    <Container style={{ paddingVertical: spacing.s20 + top }}>
      <Box alignItems={"flex-start"}>
        <IconButton iconName="arrow-back-outline" onPress={router.back} />
      </Box>
    </Container>
  );
};

export default GalleryScreen;
