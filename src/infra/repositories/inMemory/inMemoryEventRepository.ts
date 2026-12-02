import { events } from "@/data/events";
import { EventPreview, EventType } from "@/domain/event/event";
import { IEventRepository } from "@/domain/event/IEventRepository";

export class InMemoryEventRepository implements IEventRepository {
  async getAllEvents(beachId: string): Promise<EventPreview[]> {
    let eventsList = [...events];

    eventsList = eventsList.filter((event) => {
      return event.praia === beachId;
    });

    // console.log(eventsList);

    return eventsList;
  }
  async getEvent(eventId: number): Promise<EventType> {
    let evento = events.find((evento) => evento.id === eventId);

    if (!evento) {
      throw new Error("Evento não encontrado!");
    }

    // console.log(evento);

    return evento;
  }
}
