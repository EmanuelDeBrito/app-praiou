import { UserType } from "../user/user";

export interface IAuthRepository {
  signUp(name: string, email: string, password: string): Promise<string>;
  signIn(email: string, password: string): Promise<UserType>;
  signOut(): Promise<void>;
}
