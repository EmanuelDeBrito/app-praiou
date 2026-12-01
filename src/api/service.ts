import { BeachType } from "@/domain/beach/beach";
import { IBeachRepository } from "@/domain/beach/IBeachRepository";
import { CityType } from "@/domain/city/city";
import { ICityRepository } from "@/domain/city/ICityRepository";
import { EventPreview, EventType } from "@/domain/event/event";
import { IEventRepository } from "@/domain/event/IEventRepository";
import { serviceAdapter } from "./serviceAdapter";

const apiURL = process.env.EXPO_PUBLIC_API_URL;

const getAllCities = async (): Promise<CityType[]> => {
  try {
    const request = await fetch(`${apiURL}/eventos`);
    const response: CityType[] = await request.json();

    console.log(response);

    return response.map(serviceAdapter.toCity);
  } catch (error) {
    throw error;
  }
};

const getAllBeaches = async (cityId: string): Promise<BeachType[]> => {
  try {
    const request = await fetch(`${apiURL}/praias`);
    const response: BeachType[] = await request.json();

    console.log(response);

    return response.map(serviceAdapter.toBeach);
  } catch (error) {
    throw error;
  }
};

const getAllEvents = async (beachId: string): Promise<EventPreview[]> => {
  try {
    const request = await fetch(`${apiURL}/eventos`);
    const response: EventType[] = await request.json();

    console.log(response);

    return response.map(serviceAdapter.toEventPreview);
  } catch (error) {
    throw error;
  }
};

export const apiCityRepository: ICityRepository = {
  getAllCities,
};

export const apiBeachRepository: IBeachRepository = {
  getAllBeaches,
};

export const apiEventRepository: IEventRepository = {
  getAllEvents,
};
