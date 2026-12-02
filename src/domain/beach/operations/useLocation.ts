import { useFetchData } from "@/hooks/useFetchData";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";

type Props = {
  beachId?: string;
};

export const useLocation = ({ beachId }: Props) => {
  const { beach } = useRepositoryContext();

  const { data, isLoading, error } = useFetchData(
    () => (beachId ? beach.getLocation(beachId) : Promise.resolve(undefined)),
    [beachId],
  );

  return {
    location: data,
    isLoading: isLoading,
    error: error,
  };
};
