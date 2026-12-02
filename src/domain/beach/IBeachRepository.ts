import { BeachType } from "./beach";

export interface IBeachRepository {
  getAllBeaches(cityId: string): Promise<BeachType[]>;
  getLocation(
    beachId: string,
  ): Promise<{ latitude: number; longitude: number }>;
}
