import { CityType } from "@/domain/repositories/city/city";
import { useCities } from "@/domain/repositories/city/operations/useCities";
import { useDebounce } from "@/hooks/useDebounce";
import { Box } from "@/ui/components/Box";
import { Card } from "@/ui/components/Card";
import { Container } from "@/ui/components/Container";
import { NotFound } from "@/ui/components/Not-Found";
import { SearchInput } from "@/ui/components/Search-Input";
import { Header } from "@/ui/containers/Header";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { useScrollToTop } from "expo-router";
import { useRef, useState } from "react";
import { ListRenderItemInfo } from "react-native";
import Animated, { FadingTransition } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const HomeScreen = () => {
  const { spacing } = useAppTheme();
  const { top, bottom } = useSafeAreaInsets();
  const [city, setCity] = useState("");

  const debouncedCity = useDebounce(city);

  const { cities } = useCities({ cityName: debouncedCity });

  const flatListRef = useRef(null);
  useScrollToTop(flatListRef);

  const renderItem = ({ item }: ListRenderItemInfo<CityType>) => {
    return (
      <Card
        id={item.id}
        name={item.name}
        image={item.image}
        href={`/(protected)/beach/${item.id}`}
      />
    );
  };

  return (
    <Box flex={1} style={{ paddingTop: top }}>
      <Header />
      <Container>
        <Animated.FlatList
          ref={flatListRef}
          itemLayoutAnimation={FadingTransition.duration(400)}
          data={cities}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            gap: spacing.s20,
            paddingBottom: bottom,
          }}
          ListHeaderComponent={
            <SearchInput
              label="Pesquisar Cidade"
              placeholder="Pesquise uma cidade..."
              value={city}
              onChangeText={setCity}
            />
          }
          ListEmptyComponent={<NotFound label="Nenhuma cidade encontrada..." />}
        />
      </Container>
    </Box>
  );
};

export default HomeScreen;
