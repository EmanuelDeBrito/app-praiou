import { EventPreview, EventType } from "./event";

export interface IEventRepository {
  getAllEvents(beachId: string): Promise<EventPreview[]>;
  getEvent(eventId: number): Promise<EventType>;
  getMyEvents(userId: number): Promise<EventType[]>;
  getMyInscriptions(userId: number): Promise<EventType[]>;
}
