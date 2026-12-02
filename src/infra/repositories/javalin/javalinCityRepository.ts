import { CityType } from "@/domain/repositories/city/city";
import { ICityRepository } from "@/domain/repositories/city/ICityRepository";
import { javalinAdapter } from "./javalinAdapter";

export const apiURL = process.env.EXPO_PUBLIC_API_URL;

const getAllCities = async (): Promise<CityType[]> => {
  try {
    const request = await fetch(`${apiURL}/eventos`);
    const response: CityType[] = await request.json();

    console.log(response);

    return response.map(javalinAdapter.toCity);
  } catch (error) {
    throw error;
  }
};

export const javalinCityRepository: ICityRepository = {
  getAllCities,
};
