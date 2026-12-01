import { BeachType } from "@/types/beach";
import { CityType } from "@/types/city";
import { EventType } from "@/types/event";

const apiURL = process.env.EXPO_PUBLIC_API_URL;
const storageURL = process.env.EXPO_PUBLIC_API_STORAGE_URL;

const getAllCities = async (): Promise<CityType[]> => {
  try {
    const request = await fetch(`${apiURL}/eventos`);
    const response: CityType[] = await request.json();

    console.log(response);

    return response.map((city) => ({
      id: city.id,
      name: city.name,
      image: `${storageURL}/${city.image}`,
    }));
  } catch (error) {
    throw error;
  }
};

const getAllBeaches = async (cityId: string): Promise<BeachType[]> => {
  try {
    const request = await fetch(`${apiURL}/praias`);
    const response: BeachType[] = await request.json();

    console.log(response);

    return response.map((beach) => ({
      id: beach.id,
      name: beach.name,
      image: `${storageURL}/${beach.image}`,
      latitude: beach.latitude,
      longitude: beach.longitude,
      cidade: beach.cidade,
    }));
  } catch (error) {
    throw error;
  }
};

const getAllEvents = async (beachId: string): Promise<EventType[]> => {
  try {
    const request = await fetch(`${apiURL}/eventos`);
    const response: EventType[] = await request.json();

    console.log(response);

    return response.map((event) => ({
      id: event.id,
      name: event.name,
      image: event.image,
      description: event.description,
      creator: event.creator,
      cityName: event.cityName,
      beachName: event.beachName,
      date: event.date,
      hour: event.hour,
      peopleQuantity: event.peopleQuantity,
      latitude: event.latitude,
      longitude: event.longitude,
      pillList: event.pillList,
      praia: event.praia,
      participants: event.participants,
      creatorId: event.creatorId,
    }));
  } catch (error) {
    throw error;
  }
};

export const api = { getAllCities, getAllBeaches, getAllEvents };
