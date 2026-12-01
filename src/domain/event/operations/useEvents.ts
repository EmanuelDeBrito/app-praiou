import { api } from "@/api/service";
import { events } from "@/data/events";
import { EventPreview } from "@/domain/event/event";
import { useEffect, useState } from "react";

type Props = {
  beachId: string;
  eventName?: string;
};

type UseEventReturn = {
  events?: EventPreview[];
  isLoading: boolean;
  error: unknown;
};

export const useEvents = ({ beachId, eventName }: Props): UseEventReturn => {
  const [events, setEvents] = useState<EventPreview[]>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<unknown>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const events = await api.getAllEvents(beachId);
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

  if (eventName) {
    let filteredEventsList = events?.filter((event) => {
      return event.name.toLowerCase().includes(eventName.toLowerCase());
    });

    setEvents(filteredEventsList);
  }

  return {
    events: events,
    error: error,
    isLoading: loading,
  };
};

export const useEventsMock = ({ beachId, eventName }: Props) => {
  let eventsList = [...events];

  eventsList = eventsList.filter((event) => {
    return event.praia === beachId;
  });

  if (eventName) {
    eventsList = eventsList.filter((event) => {
      return event.name.toLowerCase().includes(eventName.toLowerCase());
    });
  }

  return { eventsList };
};
