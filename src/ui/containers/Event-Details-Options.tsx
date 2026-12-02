import { Box } from "@/ui/components/Box";
import { EventOptionItem } from "@/ui/components/Event-Option-Item";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { router } from "expo-router";
import { ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  eventId: number;
  toggleBottomSheetIsOpen: () => void;
};

export const EventDetailsOptions = ({
  eventId,
  toggleBottomSheetIsOpen,
}: Props) => {
  const { spacing } = useAppTheme();
  const { bottom } = useSafeAreaInsets();

  return (
    <Box paddingHorizontal="s16" style={{ paddingBottom: bottom }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          flexDirection: "row",
          alignItems: "center",
          gap: spacing.s20,
        }}
      >
        <EventOptionItem
          label="Chat"
          iconName="chatbubble-outline"
          onPress={() => {}}
        />
        <EventOptionItem
          label="Participantes"
          iconName="people-outline"
          onPress={() => {
            router.navigate(`/(protected)/participants/${eventId}`);
          }}
        />
        <EventOptionItem
          label="Localização"
          iconName="location-outline"
          onPress={toggleBottomSheetIsOpen}
        />
        <EventOptionItem
          label="Cancelar"
          iconName="close-outline"
          iconColor="background"
          exit
          onPress={() => {}}
        />
      </ScrollView>
    </Box>
  );
};
