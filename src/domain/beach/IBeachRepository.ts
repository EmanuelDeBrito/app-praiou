import { BeachType } from "./beach";

export interface IBeachRepository {
  getAllBeaches(): Promise<BeachType[]>;
}
