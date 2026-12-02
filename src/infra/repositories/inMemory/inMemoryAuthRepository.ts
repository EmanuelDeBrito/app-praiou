import { users } from "@/data/users";
import { IAuthRepository } from "@/domain/repositories/auth/IAuthRepository";
import { UserType } from "@/domain/repositories/user/user";

export class InMemoryAuthRepository implements IAuthRepository {
  async signUp(name: string, email: string, password: string): Promise<string> {
    console.log({ name, email, password });

    return "token";
  }
  async signIn(email: string, password: string): Promise<UserType> {
    const user = users.find((user) => user.email === email);

    if (!user) {
      throw new Error("Usuário não encontrado na base de dados");
    }

    return user;
  }
  async signOut(): Promise<void> {}
}
