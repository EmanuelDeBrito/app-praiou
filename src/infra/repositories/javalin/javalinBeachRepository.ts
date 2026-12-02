import { BeachType } from "@/domain/repositories/beach/beach";
import { IBeachRepository } from "@/domain/repositories/beach/IBeachRepository";
import { javalinAdapter } from "./javalinAdapter";
import { apiURL } from "./javalinCityRepository";

const getAllBeaches = async (cityId: string): Promise<BeachType[]> => {
  try {
    const request = await fetch(`${apiURL}/praias`);
    const response: BeachType[] = await request.json();

    console.log(response);

    return response.map(javalinAdapter.toBeach);
  } catch (error) {
    throw error;
  }
};

export const javalinBeachRepository: IBeachRepository = {
  getAllBeaches,
};
