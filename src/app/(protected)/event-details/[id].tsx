import { useLocation } from "@/domain/repositories/beach/operations/useLocation";
import { useEvent } from "@/domain/repositories/event/operations/useEvent";
import { Box } from "@/ui/components/Box";
import { Button } from "@/ui/components/Button";
import { Container } from "@/ui/components/Container";
import { Divider } from "@/ui/components/Divider";
import { BottomSheetLocation } from "@/ui/containers/Bottom-Sheet-Location";
import { EventDetailsCreator } from "@/ui/containers/Event-Details-Creator";
import { EventDetailsHeader } from "@/ui/containers/Event-Details-Header";
import { EventDetailsInfo } from "@/ui/containers/Event-Details-Info";
import { EventDetailsItems } from "@/ui/containers/Event-Details-Items";
import { EventDetailsLocation } from "@/ui/containers/Event-Details-Location";
import { EventDetailsOptions } from "@/ui/containers/Event-Details-Options";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const EventScreen = () => {
  const { id } = useLocalSearchParams();
  const { top, bottom } = useSafeAreaInsets();
  const [isRegistered, setIsRegistered] = useState(false);
  const bottomSheetIsOpen = useSharedValue(false);

  const { event } = useEvent({ eventId: parseInt(id as string) });
  const { location } = useLocation({ beachId: event?.praia });

  if (!event || !location) {
    return (
      <Container flex={1} justifyContent={"center"} alignItems={"center"}>
        <Text>Evento não encontrado</Text>
      </Container>
    );
  }

  const toggleBottomSheetIsOpen = () => {
    bottomSheetIsOpen.value = !bottomSheetIsOpen.value;
  };

  return (
    <>
      <Container style={{ paddingTop: top, paddingHorizontal: 0 }} scrollable>
        <EventDetailsHeader
          name={event.name}
          image={event.image}
          city={event.cityName}
          beach={event.beachName}
          date={event.date}
          hour={event.hour}
        />
        <EventDetailsInfo name={event.name} description={event.description} />
        <Divider paddingHorizontal="s16" />
        <EventDetailsCreator creatorId={event.creatorId} />
        <Divider paddingHorizontal="s16" />
        <EventDetailsItems
          city={event.cityName}
          beach={event.beachName}
          date={event.date}
          hour={event.hour}
          peopleQuantity={event.peopleQuantity}
        />
        <Divider paddingHorizontal="s16" />
        <EventDetailsLocation beachId={event.praia} />
        <Divider paddingHorizontal="s16" />
        {isRegistered && (
          <Box paddingHorizontal="s16" style={{ paddingBottom: bottom }}>
            <Button label="Participar" onPress={() => {}} />
          </Box>
        )}
        {!isRegistered && (
          <EventDetailsOptions
            eventId={event.id}
            toggleBottomSheetIsOpen={toggleBottomSheetIsOpen}
          />
        )}
      </Container>
      <BottomSheetLocation
        latitude={location.latitude}
        longitude={location.longitude}
        bottomSheetIsOpen={bottomSheetIsOpen}
        toggleBottomSheetIsOpen={toggleBottomSheetIsOpen}
      />
    </>
  );
};

export default EventScreen;
