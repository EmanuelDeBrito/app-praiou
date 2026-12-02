import { beaches } from "@/data/beaches";
import { BeachType } from "@/domain/beach/beach";
import { IBeachRepository } from "@/domain/beach/IBeachRepository";

export class InMemoryBeachRepository implements IBeachRepository {
  async getAllBeaches(cityId: string): Promise<BeachType[]> {
    let beachesList = [...beaches];

    beachesList = beachesList.filter((beach) => {
      return beach.cidade === cityId;
    });

    // console.log(beachesList);

    return beachesList;
  }
}
