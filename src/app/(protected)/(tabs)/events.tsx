import { EventPreview } from "@/domain/repositories/event/event";
import { useMyEvents } from "@/domain/repositories/event/operations/useMyEvents";
import { useMyInscriptions } from "@/domain/repositories/event/operations/useMyInscriptions";
import { useDebounce } from "@/hooks/useDebounce";
import { Box } from "@/ui/components/Box";
import { Card } from "@/ui/components/Card";
import { Container } from "@/ui/components/Container";
import { NotFound } from "@/ui/components/Not-Found";
import { SearchInput } from "@/ui/components/Search-Input";
import { Tabs } from "@/ui/components/Tabs";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { useScrollToTop } from "expo-router";
import { useRef, useState } from "react";
import { ListRenderItemInfo } from "react-native";
import Animated, { FadingTransition } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const EventsScreen = () => {
  const { spacing } = useAppTheme();
  const { top, bottom } = useSafeAreaInsets();
  const [event, setEvent] = useState("");
  const [tabSelected, setTabSelected] = useState("Meus Eventos");

  const debouncedEvent = useDebounce(event);

  const { myEvents } = useMyEvents({
    userId: 1,
    eventName: debouncedEvent,
  });

  const { myInscriptions } = useMyInscriptions({
    userId: 1,
    eventName: debouncedEvent,
  });

  const flatListRef = useRef(null);
  useScrollToTop(flatListRef);

  const renderItem = ({ item }: ListRenderItemInfo<EventPreview>) => {
    return (
      <Card
        id={item.id}
        name={item.name}
        image={item.image}
        href={`/(protected)/event-details/${item.id}`}
        pillList={item.pillList}
      />
    );
  };

  return (
    <Box flex={1} style={{ paddingTop: top }}>
      <Tabs
        tabSelected={tabSelected}
        firstTabLabel="Meus Eventos"
        secondTabLabel="Minhas Inscrições"
        onPress={setTabSelected}
      />
      <Container>
        <Animated.FlatList
          ref={flatListRef}
          itemLayoutAnimation={FadingTransition.duration(400)}
          data={tabSelected === "Meus Eventos" ? myEvents : myInscriptions}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            gap: spacing.s20,
            paddingBottom: bottom,
          }}
          ListHeaderComponent={
            <SearchInput
              label="Pesquisar Evento"
              placeholder="Pesquise um evento..."
              value={event}
              onChangeText={setEvent}
            />
          }
          ListEmptyComponent={<NotFound label="Nenhum evento encontrado..." />}
        />
      </Container>
    </Box>
  );
};

export default EventsScreen;
