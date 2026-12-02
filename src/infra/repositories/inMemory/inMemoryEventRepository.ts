import { events } from "@/data/events";
import { EventPreview } from "@/domain/event/event";
import { IEventRepository } from "@/domain/event/IEventRepository";

export class InMemoryEventRepository implements IEventRepository {
  async getAllEvents(
    beachId: string,
    eventName: string,
  ): Promise<EventPreview[]> {
    let eventsList = [...events];

    eventsList = eventsList.filter((event) => {
      return event.praia === beachId;
    });

    if (eventName) {
      eventsList = eventsList.filter((event) => {
        return event.name.toLowerCase().includes(eventName.toLowerCase());
      });
    }

    return eventsList;
  }
}
