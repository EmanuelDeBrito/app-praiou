import { Repositories } from "@/domain/repositories/repositories";
import { InMemoryAuthRepository } from "./inMemoryAuthRepository";
import { InMemoryBeachRepository } from "./inMemoryBeachRepository";
import { InMemoryCityRepository } from "./inMemoryCityRepository";
import { InMemoryEventRepository } from "./inMemoryEventRepository";
import { InMemoryPostRepository } from "./inMemoryPostRepository";
import { InMemoryUserRepository } from "./inMemoryUserRepository";

export const inMemoryRepository: Repositories = {
  auth: new InMemoryAuthRepository(),
  city: new InMemoryCityRepository(),
  beach: new InMemoryBeachRepository(),
  event: new InMemoryEventRepository(),
  user: new InMemoryUserRepository(),
  posts: new InMemoryPostRepository(),
};
