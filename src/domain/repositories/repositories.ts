import { IAuthRepository } from "./auth/IAuthRepository";
import { IBeachRepository } from "./beach/IBeachRepository";
import { ICityRepository } from "./city/ICityRepository";
import { IEventRepository } from "./event/IEventRepository";

export type Repositories = {
  auth: IAuthRepository;
  city: ICityRepository;
  beach: IBeachRepository;
  event: IEventRepository;
};
