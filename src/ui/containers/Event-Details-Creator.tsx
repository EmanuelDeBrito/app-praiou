import { useUser } from "@/domain/repositories/user/operations/useUser";
import { Avatar } from "../components/Avatar";
import { Box } from "../components/Box";
import { Text } from "../components/Text";

type Props = {
  creatorId: number;
};

export const EventDetailsCreator = ({ creatorId }: Props) => {
  const { user } = useUser(creatorId);

  if (!user) {
    return null;
  }

  return (
    <Box gap="s10" paddingHorizontal="s16">
      <Text variant="notFound">Criador do Evento</Text>
      <Avatar image={user.avatar} name={user.name} />
    </Box>
  );
};
