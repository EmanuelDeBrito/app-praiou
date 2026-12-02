import { EventPreview } from "@/domain/repositories/event/event";
import { useEvents } from "@/domain/repositories/event/operations/useEvents";
import { useDebounce } from "@/hooks/useDebounce";
import { Box } from "@/ui/components/Box";
import { Card } from "@/ui/components/Card";
import { Container } from "@/ui/components/Container";
import { NotFound } from "@/ui/components/Not-Found";
import { SearchInput } from "@/ui/components/Search-Input";
import { Header } from "@/ui/containers/Header";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ListRenderItemInfo } from "react-native";
import Animated, { FadingTransition } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const EventsScreen = () => {
  const { id } = useLocalSearchParams();

  const { spacing } = useAppTheme();
  const { top, bottom } = useSafeAreaInsets();
  const [event, setEvent] = useState("");

  const debouncedEvent = useDebounce(event);

  const { events } = useEvents({
    beachId: id as string,
    eventName: debouncedEvent,
  });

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
      <Header />
      <Container>
        <Animated.FlatList
          itemLayoutAnimation={FadingTransition.duration(400)}
          data={events}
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
