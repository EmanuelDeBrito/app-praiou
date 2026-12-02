import { useSignOut } from "@/domain/repositories/auth/operations/useSignOut";
import { UserType } from "@/domain/repositories/user/user";
import { Box } from "@/ui/components/Box";
import { ProfileItem } from "@/ui/components/Profile-Item";
import { router } from "expo-router";

type Props = {
  user: UserType;
};

export const ProfileOptions = ({ user }: Props) => {
  const { signOut } = useSignOut();

  return (
    <Box paddingHorizontal="s16" marginVertical="s34" gap="s16">
      <ProfileItem
        label="Editar Perfil"
        iconName="create-outline"
        divider
        onPress={() => {}}
      />
      <ProfileItem
        label="Alterar Senha"
        iconName="lock-closed-outline"
        divider
        onPress={() => {}}
      />
      <ProfileItem
        label="Amigos"
        iconName="people-outline"
        divider
        onPress={() => {}}
      />
      <ProfileItem
        label="Postagens"
        iconName="image-outline"
        divider
        onPress={() => router.navigate(`/(protected)/gallery/${user.id}`)}
      />
      <ProfileItem
        label="Cronômetro"
        iconName="time-outline"
        divider
        onPress={() => {}}
      />
      <ProfileItem
        label="Logout"
        iconName="log-out-outline"
        iconColor="error"
        onPress={signOut}
      />
    </Box>
  );
};
