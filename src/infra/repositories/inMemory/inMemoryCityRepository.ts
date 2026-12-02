import { cities } from "@/data/cities";
import { CityType } from "@/domain/city/city";
import { ICityRepository } from "@/domain/city/ICityRepository";

export class InMemoryCityRepository implements ICityRepository {
  async getAllCities(): Promise<CityType[]> {
    let citiesList = [...cities];

    // console.log(citiesList);

    return citiesList;
  }
}
