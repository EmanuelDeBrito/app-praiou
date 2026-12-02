import { EventPreview } from "@/domain/event/event";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";
import { useEffect, useMemo, useState } from "react";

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

  const [events, setEvents] = useState<EventPreview[]>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<unknown>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const events = await event.getAllEvents(beachId);
      setEvents(events);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredEvents = useMemo(() => {
    if (!eventName?.trim() || !events) {
      return events;
    }

    return events.filter((item) =>
      item.name.toLowerCase().includes(eventName.toLowerCase()),
    );
  }, [events, eventName]);

  return {
    events: filteredEvents,
    error: error,
    isLoading: loading,
  };
};
