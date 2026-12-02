import { Repositories } from "@/domain/repositories/repositories";
import { javalinBeachRepository } from "./javalinBeachRepository";
import { javalinCityRepository } from "./javalinCityRepository";
import { javalinEventRepository } from "./javalinEventRepository";

export const javalinRepository: Repositories = {
  city: javalinCityRepository,
  beach: javalinBeachRepository,
  event: javalinEventRepository,
};
