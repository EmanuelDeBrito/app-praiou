import { IAuthRepository } from "./auth/IAuthRepository";
import { IBeachRepository } from "./beach/IBeachRepository";
import { ICityRepository } from "./city/ICityRepository";
import { IEventRepository } from "./event/IEventRepository";
import { IPostRepository } from "./post/IPostRepository";
import { IUserRepository } from "./user/IUserRepository";

export type Repositories = {
  auth: IAuthRepository;
  city: ICityRepository;
  beach: IBeachRepository;
  event: IEventRepository;
  user: IUserRepository;
  posts: IPostRepository;
};
