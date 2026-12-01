import { Container } from "@/components/Container";
import { useAppTheme } from "@/theme/useAppTheme";
import { useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ParticipantsScreen = () => {
  const { id } = useLocalSearchParams();
  const { spacing } = useAppTheme();
  const { top, bottom } = useSafeAreaInsets();

  return <Container style={{ paddingTop: spacing.s20 + top }}></Container>;
};

export default ParticipantsScreen;
