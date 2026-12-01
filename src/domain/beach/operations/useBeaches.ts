import { beaches } from "@/data/beaches";
import { BeachType } from "@/domain/beach/beach";
import { useEffect, useState } from "react";
import { IBeachRepository } from "../IBeachRepository";

type Props = {
  cityId: string;
  beachName?: string;
  repository: IBeachRepository;
};

type UseBeachesReturn = {
  beaches?: BeachType[];
  isLoading: boolean;
  error: unknown;
};

export const useBeaches = ({
  cityId,
  beachName,
  repository,
}: Props): UseBeachesReturn => {
  const [beaches, setBeaches] = useState<BeachType[]>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<unknown>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const beaches = await repository.getAllBeaches(cityId);
      setBeaches(beaches);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (beachName) {
    let filteredBeachesList = beaches?.filter((beach) => {
      return beach.name.toLowerCase().includes(beachName.toLowerCase());
    });

    setBeaches(filteredBeachesList);
  }

  return {
    beaches: beaches,
    error: error,
    isLoading: loading,
  };
};

export const useBeachesMock = ({ cityId, beachName }: Props) => {
  let beachesList = [...beaches];

  beachesList = beachesList.filter((beach) => {
    return beach.cidade === cityId;
  });

  if (beachName) {
    beachesList = beachesList.filter((beach) => {
      return beach.name.toLowerCase().includes(beachName.toLowerCase());
    });
  }

  return { beachesList };
};
