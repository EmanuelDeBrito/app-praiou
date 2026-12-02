import { useMutation } from "@/domain/operations/useMutation";
import { useFeedbackContext } from "@/infra/feedback/Feedback-Provider";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";
import { UserType } from "../../user/user";
import { useAuthContext } from "../Auth-Context";

type UseSignInReturn = {
  signIn: (variables: {
    email: string;
    password: string;
  }) => Promise<void | UserType>;
  isLoading: boolean;
  error: unknown;
};

export const useSignIn = (): UseSignInReturn => {
  const { send } = useFeedbackContext();
  const { auth } = useRepositoryContext();
  const { saveUser } = useAuthContext();

  const { mutate, isLoading, error } = useMutation<
    UserType,
    { email: string; password: string }
  >({
    mutateFn: ({ email, password }) => auth.signIn(email, password),
    onSuccess: (user) => {
      saveUser(user);
      send({
        title: "Sucesso",
        description: `Login realizado com sucesso: ${user.name}`,
      });
    },
    onError: (error) => send({ title: "Erro", description: `${error}` }),
  });

  return {
    signIn: mutate,
    isLoading: isLoading,
    error: error,
  };
};
