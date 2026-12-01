import { Repositories } from "@/domain/repositories";
import { InMemoryBeachRepository } from "./inMemoryBeachRepository";
import { InMemoryCityRepository } from "./inMemoryCityRepository";
import { InMemoryEventRepository } from "./inMemoryEventRepository";

export const inMemoryRepository: Repositories = {
  city: new InMemoryCityRepository(),
  beach: new InMemoryBeachRepository(),
  event: new InMemoryEventRepository(),
};
