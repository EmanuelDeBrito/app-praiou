import { useMutation } from "@/domain/operations/useMutation";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";
import { UserType } from "../../user/user";

export const useSignIn = () => {
  const { auth } = useRepositoryContext();

  return useMutation<UserType, { email: string; password: string }>({
    mutateFn: ({ email, password }) => auth.signIn(email, password),
    onSuccess: (user) =>
      console.log("Sucesso ao realizar o login: " + user.name),
    onError: (error) => console.log("Erro: " + error),
  });
};
