import { UserType } from "./user";

export interface IUserRepository {
  getUser(userId: number): Promise<UserType>;
  getEventParticipants(eventId: number): Promise<UserType[]>;
}
