import { useMyPosts } from "@/domain/repositories/post/operations/useMyPosts";
import { PostType } from "@/domain/repositories/post/post";
import { Box } from "@/ui/components/Box";
import { Container } from "@/ui/components/Container";
import { GalleryItem } from "@/ui/components/Gallery-Item";
import { IconButton } from "@/ui/components/Icon-Button";
import { NotFound } from "@/ui/components/Not-Found";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { router, useLocalSearchParams } from "expo-router";
import { ListRenderItemInfo, useWindowDimensions } from "react-native";
import Animated, { FadingTransition } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const GalleryScreen = () => {
  const { id } = useLocalSearchParams();
  const { spacing } = useAppTheme();
  const { top, bottom } = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const { myPosts } = useMyPosts({ userId: parseInt(id as string) });

  const HORIZONTAL_PADDING = spacing.s16;
  const GAP = spacing.s16;
  const itemSize = (width - HORIZONTAL_PADDING * 2 - GAP) / 2;

  const renderItem = ({ item }: ListRenderItemInfo<PostType>) => {
    return (
      <GalleryItem image={item.image} width={itemSize} height={itemSize} />
    );
  };

  return (
    <Container style={{ paddingVertical: spacing.s20 + top }}>
      <Box alignItems={"flex-start"}>
        <IconButton iconName="arrow-back-outline" onPress={router.back} />
      </Box>

      <Animated.FlatList
        itemLayoutAnimation={FadingTransition.duration(400)}
        data={myPosts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          gap: spacing.s20,
          paddingTop: spacing.s30,
          paddingBottom: bottom,
        }}
        columnWrapperStyle={{
          gap: spacing.s16,
        }}
        ListEmptyComponent={<NotFound label="Nenhuma postagem encontrada" />}
      />
    </Container>
  );
};

export default GalleryScreen;
