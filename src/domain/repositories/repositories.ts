import { IBeachRepository } from "./beach/IBeachRepository";
import { ICityRepository } from "./city/ICityRepository";
import { IEventRepository } from "./event/IEventRepository";

export type Repositories = {
  city: ICityRepository;
  beach: IBeachRepository;
  event: IEventRepository;
};
