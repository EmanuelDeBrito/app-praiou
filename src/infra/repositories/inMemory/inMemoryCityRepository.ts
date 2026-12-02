import { cities } from "@/data/cities";
import { CityType } from "@/domain/repositories/city/city";
import { ICityRepository } from "@/domain/repositories/city/ICityRepository";

export class InMemoryCityRepository implements ICityRepository {
  async getAllCities(): Promise<CityType[]> {
    let citiesList = [...cities];

    // console.log(citiesList);

    return citiesList;
  }
}
