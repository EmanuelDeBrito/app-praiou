import { beaches } from "@/data/beaches";
import { BeachType } from "@/domain/repositories/beach/beach";
import { IBeachRepository } from "@/domain/repositories/beach/IBeachRepository";

export class InMemoryBeachRepository implements IBeachRepository {
  async getAllBeaches(cityId: string): Promise<BeachType[]> {
    let beachesList = [...beaches];

    beachesList = beachesList.filter((beach) => {
      return beach.cidade === cityId;
    });

    // console.log(beachesList);

    return beachesList;
  }
  async getLocation(
    beachId: string,
  ): Promise<{ latitude: number; longitude: number }> {
    let beach = beaches.find((beach) => beach.id === beachId) as BeachType;

    let latitude = beach.latitude;
    let longitude = beach.longitude;

    // console.log("Latitude: " + latitude);
    // console.log("Latitude: " + longitude);

    return {
      latitude,
      longitude,
    };
  }
}
