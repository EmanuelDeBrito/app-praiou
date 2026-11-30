import { Box } from "@/components/Box";
import { GalleryItem } from "@/components/Gallery-Item";
import { Text } from "@/components/Text";
import { useAppTheme } from "@/theme/useAppTheme";
import { PostType } from "@/types/post";
import { ScrollView } from "react-native";

type Props = {
  label: string;
  posts: PostType[];
};

export const ProfileGallery = ({ label, posts }: Props) => {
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
