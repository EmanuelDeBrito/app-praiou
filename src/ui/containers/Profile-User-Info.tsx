import { ProfileAvatar } from "@/ui/components/Profile-Avatar";
import { Thumbnail } from "@/ui/components/Thumbnail";

type Props = {
  userAvatar: number;
  userName: string;
  userEmail: string;
};

export const ProfileUserInfo = ({ userAvatar, userName, userEmail }: Props) => {
  return (
    <>
      <Thumbnail />
      <ProfileAvatar avatar={userAvatar} name={userName} email={userEmail} />
    </>
  );
};
