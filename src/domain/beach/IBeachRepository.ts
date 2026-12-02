import { BeachType } from "./beach";

export interface IBeachRepository {
  getAllBeaches(cityId: string, beachName?: string): Promise<BeachType[]>;
}
