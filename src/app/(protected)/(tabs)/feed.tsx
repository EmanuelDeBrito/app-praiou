import { Box } from "@/components/Box";
import { FeedHeader } from "@/components/Feed-Header";
import { useUser } from "@/hooks/useUser";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const FeedScreen = () => {
  const { top } = useSafeAreaInsets();
  const { user } = useUser(1);

  if (!user) {
    return null;
  }

  return (
    <Box flex={1} style={{ paddingTop: top }}>
      <FeedHeader
        label="O que você está fazendo?"
        image={user.avatar}
        onPress={() => {}}
      />
    </Box>
  );
};

export default FeedScreen;
