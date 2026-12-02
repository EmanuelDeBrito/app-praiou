import { PostType } from "@/domain/repositories/post/post";
import { Box } from "@/ui/components/Box";
import { GalleryItem } from "@/ui/components/Gallery-Item";
import { Text } from "@/ui/components/Text";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  label: string;
  posts: PostType[];
};

export const ProfileGallery = ({ label, posts }: Props) => {
  const { bottom } = useSafeAreaInsets();
  const { spacing } = useAppTheme();

  return (
    <Box gap="s10" marginVertical="s8">
      <Text paddingHorizontal="s16" variant="bold20">
        {label}
      </Text>
      <ScrollView
        contentContainerStyle={{
          gap: spacing.s10,
          paddingHorizontal: spacing.s16,
          marginBottom: bottom,
        }}
        showsHorizontalScrollIndicator={false}
        horizontal
      >
        {posts.map((post) => (
          <GalleryItem key={post.id} image={post.image} />
        ))}
      </ScrollView>
    </Box>
  );
};
