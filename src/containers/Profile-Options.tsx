import { Box } from "@/components/Box";
import { ProfileItem } from "@/components/Profile-Item";

export const ProfileOptions = () => {
  return (
    <Box paddingHorizontal="s16" marginVertical="s34" gap="s16">
      <ProfileItem label="Editar Perfil" iconName="create-outline" divider />
      <ProfileItem
        label="Alterar Senha"
        iconName="lock-closed-outline"
        divider
      />
      <ProfileItem label="Amigos" iconName="people-outline" divider />
      <ProfileItem label="Postagens" iconName="image-outline" divider />
      <ProfileItem label="Cronômetro" iconName="time-outline" divider />
      <ProfileItem
        label="Logout"
        iconName="log-out-outline"
        iconColor="error"
      />
    </Box>
  );
};
