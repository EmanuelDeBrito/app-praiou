import { cities } from "@/data/cities";
import { CityType } from "@/domain/city/city";
import { ICityRepository } from "@/domain/city/ICityRepository";

export class inMemoryCityRepository implements ICityRepository {
  async getAllCities(): Promise<CityType[]> {
    return cities;
  }
}
