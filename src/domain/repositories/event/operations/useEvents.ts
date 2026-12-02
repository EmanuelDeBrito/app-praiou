import { useQueryFilter } from "@/domain/operations/useQueryFilter";
import { EventPreview } from "@/domain/repositories/event/event";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";

type Props = {
  beachId: string;
  eventName?: string;
};

type UseEventsReturn = {
  events?: EventPreview[];
  isLoading: boolean;
  error: unknown;
};

export const useEvents = ({ beachId, eventName }: Props): UseEventsReturn => {
  const { event } = useRepositoryContext();

  const { data, isLoading, error } = useQueryFilter(
    () => event.getAllEvents(beachId),
    eventName,
    [beachId],
  );

  return {
    events: data,
    isLoading: isLoading,
    error: error,
  };
};
