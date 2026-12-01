import { EventPreview } from "./event";

export interface IEventRepository {
  getAllEvents(): Promise<EventPreview[]>;
}
