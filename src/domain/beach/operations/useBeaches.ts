import { BeachType } from "@/domain/beach/beach";
import { useQueryFilter } from "@/domain/operations/useQueryFilter";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";

type Props = {
  cityId: string;
  beachName?: string;
};

type UseBeachesReturn = {
  beaches?: BeachType[];
  isLoading: boolean;
  error: unknown;
};

export const useBeaches = ({ cityId, beachName }: Props): UseBeachesReturn => {
  const { beach } = useRepositoryContext();

  const { data, isLoading, error } = useQueryFilter(
    () => beach.getAllBeaches(cityId),
    beachName,
    [cityId],
  );

  return {
    beaches: data,
    isLoading: isLoading,
    error: error,
  };
};
