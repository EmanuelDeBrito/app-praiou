import { EventPreview } from "./event";

export interface IEventRepository {
  getAllEvents(beachId: string): Promise<EventPreview[]>;
}
