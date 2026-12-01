import { BeachType } from "@/types/beach";
import { CityType } from "@/types/city";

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

const getAllBeaches = async (): Promise<BeachType[]> => {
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

export const api = { getAllCities, getAllBeaches };
