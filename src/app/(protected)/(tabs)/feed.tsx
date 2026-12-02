import { usePosts } from "@/domain/repositories/post/operations/usePosts";
import { PostType } from "@/domain/repositories/post/post";
import { useUser } from "@/domain/repositories/user/operations/useUser";
import { Box } from "@/ui/components/Box";
import { Container } from "@/ui/components/Container";
import { FeedHeader } from "@/ui/components/Feed-Header";
import { NotFound } from "@/ui/components/Not-Found";
import { PostItem } from "@/ui/components/Post-Item";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { useScrollToTop } from "expo-router";
import { useRef } from "react";
import { ListRenderItemInfo } from "react-native";
import Animated, { FadingTransition } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const FeedScreen = () => {
  const { top, bottom } = useSafeAreaInsets();
  const { spacing } = useAppTheme();

  const { user } = useUser({ userId: 1 });
  const { posts } = usePosts();

  const flatListRef = useRef(null);
  useScrollToTop(flatListRef);

  if (!user) {
    return null;
  }

  const renderItem = ({ item }: ListRenderItemInfo<PostType>) => {
    return (
      <PostItem
        userId={item.userId}
        city={item.city}
        beach={item.beach}
        time={item.time}
        description={item.description}
        image={item.image}
      />
    );
  };

  return (
    <Box flex={1} style={{ paddingTop: top }}>
      <FeedHeader
        label="O que você está fazendo?"
        image={user.avatar}
        onPress={() => {}}
      />
      <Container>
        <Animated.FlatList
          ref={flatListRef}
          itemLayoutAnimation={FadingTransition.duration(400)}
          data={posts}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            gap: spacing.s28,
            paddingBottom: bottom,
          }}
          ListEmptyComponent={
            <NotFound label="Nenhuma postagem encontrada..." />
          }
        />
      </Container>
    </Box>
  );
};

export default FeedScreen;
