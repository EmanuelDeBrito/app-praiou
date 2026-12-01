import { beaches } from "@/data/beaches";
import { BeachType } from "@/domain/beach/beach";
import { IBeachRepository } from "@/domain/beach/IBeachRepository";

export class inMemoryBeachRepository implements IBeachRepository {
  async getAllBeaches(cityId: string): Promise<BeachType[]> {
    return beaches;
  }
}
