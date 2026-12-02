import { events } from "@/data/events";
import { users } from "@/data/users";
import { IUserRepository } from "@/domain/repositories/user/IUserRepository";
import { UserType } from "@/domain/repositories/user/user";

export class InMemoryUserRepository implements IUserRepository {
  async getUser(userId: number): Promise<UserType> {
    const user = users.find((user) => user.id === userId);

    if (!user) {
      throw new Error("Usuário não encontrado!");
    }

    // console.log(user);

    return user;
  }
  async getEventParticipants(eventId: number): Promise<UserType[]> {
    let event = events.find((event) => event.id === eventId);

    let participantsList = users.filter((user) =>
      event?.participants.includes(user.id),
    );

    // console.log(participantsList);

    return participantsList;
  }
}
