import { BeachType } from "@/domain/beach/beach";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";
import { useEffect, useMemo, useState } from "react";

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

  const [beaches, setBeaches] = useState<BeachType[]>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<unknown>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const beaches = await beach.getAllBeaches(cityId);
      setBeaches(beaches);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [cityId]);

  const filteredBeaches = useMemo(() => {
    if (!beachName?.trim() || !beaches) {
      return beaches;
    }

    return beaches.filter((item) =>
      item.name.toLowerCase().includes(beachName.toLowerCase()),
    );
  }, [beaches, beachName]);

  return {
    beaches: filteredBeaches,
    error: error,
    isLoading: loading,
  };
};
