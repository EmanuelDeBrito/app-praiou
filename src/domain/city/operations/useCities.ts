import { cities } from "@/data/cities";
import { CityType } from "@/domain/city/city";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";
import { useEffect, useState } from "react";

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

  const [cities, setCities] = useState<CityType[]>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<unknown>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const cities = await city.getAllCities();
      setCities(cities);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (cityName) {
    let filteredCitiesList = cities?.filter((city) => {
      return city.name.toLowerCase().includes(cityName.toLowerCase());
    });

    setCities(filteredCitiesList);
  }

  return {
    cities: cities,
    error: error,
    isLoading: loading,
  };
};

export const useCitiesMock = ({ cityName }: Props) => {
  let citiesList = [...cities];

  if (cityName) {
    citiesList = citiesList.filter((city) => {
      return city.name.toLowerCase().includes(cityName.toLowerCase());
    });
  }

  return { citiesList };
};
