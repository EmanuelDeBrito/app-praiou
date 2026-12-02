import { useQueryFilter } from "@/domain/operations/useQueryFilter";
import { CityType } from "@/domain/repositories/city/city";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";

type Props = {
  cityName?: string;
};

type UseCitiesReturn = {
  cities?: CityType[];
  isLoading: boolean;
  error: unknown;
};

export const useCities = ({ cityName }: Props): UseCitiesReturn => {
  const { city } = useRepositoryContext();

  const { data, isLoading, error } = useQueryFilter(
    () => city.getAllCities(),
    cityName,
  );

  return {
    cities: data,
    isLoading: isLoading,
    error: error,
  };
};
