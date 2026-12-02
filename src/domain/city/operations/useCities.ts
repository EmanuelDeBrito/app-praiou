import { CityType } from "@/domain/city/city";
import { useFetchList } from "@/hooks/useFetchList";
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

  const { data, isLoading, error } = useFetchList(
    () => city.getAllCities(),
    cityName,
  );

  return {
    cities: data,
    isLoading: isLoading,
    error: error,
  };
};
