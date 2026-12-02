import { CityType } from "./city";

export interface ICityRepository {
  getAllCities(): Promise<CityType[]>;
}
