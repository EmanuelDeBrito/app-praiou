import { useQueryFilter } from "@/domain/operations/useQueryFilter";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";

type Props = {
  userId: number;
  eventName?: string;
};

export const useMyInscriptions = ({ userId, eventName }: Props) => {
  const { event } = useRepositoryContext();

  const { data, isLoading, error } = useQueryFilter(
    () => event.getMyInscriptions(userId),
    eventName,
    [userId],
  );

  return {
    myInscriptions: data,
    isLoading: isLoading,
    error: error,
  };
};
