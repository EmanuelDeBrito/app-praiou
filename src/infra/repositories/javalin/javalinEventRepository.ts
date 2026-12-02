import { EventPreview, EventType } from "@/domain/repositories/event/event";
import { IEventRepository } from "@/domain/repositories/event/IEventRepository";
import { javalinAdapter } from "./javalinAdapter";
import { apiURL } from "./javalinCityRepository";

const getAllEvents = async (beachId: string): Promise<EventPreview[]> => {
  try {
    const request = await fetch(`${apiURL}/eventos`);
    const response: EventType[] = await request.json();

    console.log(response);

    return response.map(javalinAdapter.toEventPreview);
  } catch (error) {
    throw error;
  }
};

export const javalinEventRepository: IEventRepository = {
  getAllEvents,
};
