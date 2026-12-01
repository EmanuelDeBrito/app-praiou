import { cities } from "@/data/cities";
import { CityType } from "@/domain/city/city";
import { useEffect, useState } from "react";
import { ICityRepository } from "../ICityRepository";

type Props = {
  cityName?: string;
  repository: ICityRepository;
};

type UseCitiesReturn = {
  cities?: CityType[];
  isLoading: boolean;
  error: unknown;
};

export const useCities = ({ cityName, repository }: Props): UseCitiesReturn => {
  const [cities, setCities] = useState<CityType[]>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<unknown>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const cities = await repository.getAllCities();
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
