import { DependencyList, useMemo } from "react";
import { useQuery } from "./useQuery";

type WithName = {
  name: string;
};

export function useQueryFilter<ItemT extends WithName>(
  requestFunction: () => Promise<ItemT[]>,
  searchTerm?: string,
  dependencies: DependencyList = [],
) {
  const { data, isLoading, error } = useQuery(requestFunction, dependencies);

  const filteredData = useMemo(() => {
    if (!searchTerm?.trim() || !data) {
      return data;
    }

    return data.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [data, searchTerm]);

  return {
    data: filteredData,
    isLoading: isLoading,
    error: error,
  };
}
