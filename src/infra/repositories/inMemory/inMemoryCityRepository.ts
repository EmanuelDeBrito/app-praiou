import { cities } from "@/data/cities";
import { CityType } from "@/domain/city/city";
import { ICityRepository } from "@/domain/city/ICityRepository";

export class InMemoryCityRepository implements ICityRepository {
  async getAllCities(cityName: string): Promise<CityType[]> {
    let citiesList = [...cities];

    if (cityName) {
      citiesList = citiesList.filter((city) => {
        return city.name.toLowerCase().includes(cityName.toLowerCase());
      });
    }

    return citiesList;
  }
}
