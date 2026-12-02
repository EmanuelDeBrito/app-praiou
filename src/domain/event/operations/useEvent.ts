import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";
import { useEffect, useState } from "react";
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

  const [fullEvent, setFullEvent] = useState<EventType>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<unknown>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const fullEvent = await event.getEvent(eventId);
      setFullEvent(fullEvent);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [eventId]);

  return {
    event: fullEvent,
    error: error,
    isLoading: loading,
  };
};
