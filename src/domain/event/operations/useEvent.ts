import { useFetchData } from "@/hooks/useFetchData";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";
import { EventType } from "../event";

type Props = {
  eventId: number;
};

type UseEventReturn = {
  event?: EventType;
  isLoading: boolean;
  error: unknown;
};

export const useEvent = ({ eventId }: Props): UseEventReturn => {
  const { event } = useRepositoryContext();

  const { data, isLoading, error } = useFetchData(
    () => event.getEvent(eventId),
    [eventId],
  );

  return {
    event: data,
    isLoading: isLoading,
    error: error,
  };
};
