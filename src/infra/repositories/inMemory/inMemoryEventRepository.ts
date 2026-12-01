import { events } from "@/data/events";
import { EventPreview } from "@/domain/event/event";
import { IEventRepository } from "@/domain/event/IEventRepository";

export class inMemoryEventRepository implements IEventRepository {
  async getAllEvents(beachId: string): Promise<EventPreview[]> {
    return events;
  }
}
