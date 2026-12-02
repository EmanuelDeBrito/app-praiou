import { EventPreview } from "./event";

export interface IEventRepository {
  getAllEvents(beachId: string, eventName?: string): Promise<EventPreview[]>;
}
