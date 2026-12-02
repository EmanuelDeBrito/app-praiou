import { useMutation } from "@/domain/operations/useMutation";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";
import { UserType } from "../../user/user";

type UseSignInReturn = {
  signIn: (variables: {
    email: string;
    password: string;
  }) => Promise<void | UserType>;
  isLoading: boolean;
  error: unknown;
};

export const useSignIn = (): UseSignInReturn => {
  const { auth } = useRepositoryContext();

  const { mutate, isLoading, error } = useMutation<
    UserType,
    { email: string; password: string }
  >({
    mutateFn: ({ email, password }) => auth.signIn(email, password),
    onSuccess: (user) =>
      console.log("Sucesso ao realizar o login: " + user.name),
    onError: (error) => console.log("Erro: " + error),
  });

  return {
    signIn: mutate,
    isLoading: isLoading,
    error: error,
  };
};
