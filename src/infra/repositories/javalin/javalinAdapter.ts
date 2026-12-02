import { BeachType } from "@/domain/repositories/beach/beach";
import { CityType } from "@/domain/repositories/city/city";
import { EventPreview, EventType } from "@/domain/repositories/event/event";

const storageURL = process.env.EXPO_PUBLIC_API_STORAGE_URL;

const toCity = (city: CityType): CityType => {
  return {
    id: city.id,
    name: city.name,
    image: `${storageURL}/${city.image}`,
  };
};

const toBeach = (beach: BeachType): BeachType => {
  return {
    id: beach.id,
    name: beach.name,
    image: `${storageURL}/${beach.image}`,
    latitude: beach.latitude,
    longitude: beach.longitude,
    cidade: beach.cidade,
  };
};

const toEventPreview = (event: EventType): EventPreview => {
  return {
    id: event.id,
    name: event.name,
    image: `${storageURL}/${event.image}`,
    pillList: event.pillList,
  };
};

export const javalinAdapter = { toCity, toBeach, toEventPreview };
