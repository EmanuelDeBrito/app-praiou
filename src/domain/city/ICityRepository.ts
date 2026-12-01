import { CityType } from "./city";

export interface ICityRepository {
  getAllCities(cityName?: string): Promise<CityType[]>;
}
