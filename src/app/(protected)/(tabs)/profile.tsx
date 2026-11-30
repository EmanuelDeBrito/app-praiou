import { Container } from "@/components/Container";
import { ProfileGallery } from "@/containers/Profile-Gallery";
import { ProfileOptions } from "@/containers/Profile-Options";
import { ProfileUserInfo } from "@/containers/Profile-User-Info";
import { usePosts } from "@/hooks/usePosts";
import { useUser } from "@/hooks/useUser";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ProfileScreen = () => {
  const { top } = useSafeAreaInsets();

  const { user } = useUser(1);
  const { posts } = usePosts(1);

  if (!user) {
    return null;
  }

  return (
    <Container style={{ paddingTop: top, paddingHorizontal: 0 }} scrollable>
      <ProfileUserInfo
        userAvatar={user.avatar}
        userName={user.name}
        userEmail={user.email}
      />
      <ProfileOptions user={user} />
      <ProfileGallery label="Postagens" posts={posts} />
    </Container>
  );
};

export default ProfileScreen;
