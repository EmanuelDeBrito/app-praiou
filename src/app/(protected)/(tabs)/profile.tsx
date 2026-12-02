import { useMyPosts } from "@/domain/repositories/post/operations/useMyPosts";
import { useUser } from "@/domain/repositories/user/operations/useUser";
import { Container } from "@/ui/components/Container";
import { ProfileGallery } from "@/ui/containers/Profile-Gallery";
import { ProfileOptions } from "@/ui/containers/Profile-Options";
import { ProfileUserInfo } from "@/ui/containers/Profile-User-Info";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ProfileScreen = () => {
  const { top } = useSafeAreaInsets();

  const { user } = useUser({ userId: 1 });
  const { myPosts } = useMyPosts({ userId: 1 });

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
      <ProfileGallery label="Postagens" posts={myPosts ?? []} />
    </Container>
  );
};

export default ProfileScreen;
