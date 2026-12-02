import { useQuery } from "@/domain/operations/useQuery";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";
import { UserType } from "../user";

type Props = {
  userId: number;
};

type UseUserReturn = {
  user?: UserType;
  isLoading: boolean;
  error: unknown;
};

export const useUser = ({ userId }: Props): UseUserReturn => {
  const { user } = useRepositoryContext();

  const { data, isLoading, error } = useQuery(
    () => user.getUser(userId),
    [userId],
  );

  return {
    user: data,
    isLoading: isLoading,
    error: error,
  };
};

// const user = users.find((user) => user.id === userId);

//   return { user };
