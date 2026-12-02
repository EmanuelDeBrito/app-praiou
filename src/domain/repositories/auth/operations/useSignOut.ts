import { useMutation } from "@/domain/operations/useMutation";
import { useFeedbackContext } from "@/infra/feedback/Feedback-Provider";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";
import { useAuthContext } from "../Auth-Context";

type UseSignOutReturn = {
  signOut: (variable: unknown) => Promise<void>;
  isLoading: boolean;
  error: unknown;
};

export const useSignOut = (): UseSignOutReturn => {
  const { send } = useFeedbackContext();
  const { auth } = useRepositoryContext();
  const { removeUser } = useAuthContext();

  const { mutate, isLoading, error } = useMutation({
    mutateFn: () => auth.signOut(),
    onSuccess: () => {
      removeUser();
      send({
        title: "Sucesso",
        description: `Logout realizado com sucesso`,
      });
    },
    onError: (error) => send({ title: "Erro", description: `${error}` }),
  });

  return {
    signOut: mutate,
    isLoading: isLoading,
    error: error,
  };
};
