import { events } from "@/data/events";
import { EventPreview, EventType } from "@/domain/repositories/event/event";
import { IEventRepository } from "@/domain/repositories/event/IEventRepository";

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

  async getMyEvents(userId: number): Promise<EventType[]> {
    let myEventsList = [...events];

    myEventsList = events.filter((item) => {
      return item.creatorId === userId;
    });

    // console.log(myEventsList);

    return myEventsList;
  }

  async getMyInscriptions(userId: number): Promise<EventType[]> {
    let myInscriptionsList = [...events];

    myInscriptionsList = events.filter((item) => {
      return item.participants.includes(userId);
    });

    // console.log(myInscriptionsList);

    return myInscriptionsList;
  }
}
