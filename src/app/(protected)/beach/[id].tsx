import { BeachType } from "@/domain/repositories/beach/beach";
import { useBeaches } from "@/domain/repositories/beach/operations/useBeaches";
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

const BeachScreen = () => {
  const { id } = useLocalSearchParams();

  const { spacing } = useAppTheme();
  const { top, bottom } = useSafeAreaInsets();
  const [beach, setBeach] = useState("");

  const debouncedBeach = useDebounce(beach);

  const { beaches } = useBeaches({
    cityId: id as string,
    beachName: debouncedBeach,
  });

  const renderItem = ({ item }: ListRenderItemInfo<BeachType>) => {
    return (
      <Card
        id={item.id}
        name={item.name}
        image={item.image}
        href={`/(protected)/events/${item.id}`}
      />
    );
  };

  return (
    <Box flex={1} style={{ paddingTop: top }}>
      <Header />
      <Container>
        <Animated.FlatList
          itemLayoutAnimation={FadingTransition.duration(400)}
          data={beaches}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            gap: spacing.s20,
            paddingBottom: bottom,
          }}
          ListHeaderComponent={
            <SearchInput
              label="Pesquisar Praia"
              placeholder="Pesquise uma praia..."
              value={beach}
              onChangeText={setBeach}
            />
          }
          ListEmptyComponent={<NotFound label="Nenhuma praia encontrada..." />}
        />
      </Container>
    </Box>
  );
};

export default BeachScreen;
