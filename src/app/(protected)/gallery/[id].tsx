import { Container } from "@/components/Container";
import { useAppTheme } from "@/theme/useAppTheme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const GalleryScreen = () => {
  const { spacing } = useAppTheme();
  const { top } = useSafeAreaInsets();

  return <Container style={{ paddingVertical: spacing.s20 + top }}></Container>;
};

export default GalleryScreen;
