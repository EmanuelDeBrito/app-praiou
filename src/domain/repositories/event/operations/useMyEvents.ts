import { useQueryFilter } from "@/domain/operations/useQueryFilter";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";

type Props = {
  userId: number;
  eventName?: string;
};

export const useMyEvents = ({ userId, eventName }: Props) => {
  const { event } = useRepositoryContext();

  const { data, isLoading, error } = useQueryFilter(
    () => event.getMyEvents(userId),
    eventName,
    [userId],
  );

  return {
    myEvents: data,
    isLoading: isLoading,
    error: error,
  };
};
