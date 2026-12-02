import { useQuery } from "@/domain/operations/useQuery";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";
import { UserType } from "../user";

type Props = {
  eventId: number;
};

type UseParticipantsReturn = {
  users?: UserType[];
  isLoading: boolean;
  error: unknown;
};

export const useParticipants = ({ eventId }: Props): UseParticipantsReturn => {
  const { user } = useRepositoryContext();

  const { data, isLoading, error } = useQuery(
    () => user.getEventParticipants(eventId),
    [eventId],
  );

  return {
    users: data,
    isLoading: isLoading,
    error: error,
  };
};

// let event = events.find((event) => event.id === eventId);

//   let participantsList = users.filter((user) =>
//     event?.participants.includes(user.id),
//   );

//   return { participantsList };
