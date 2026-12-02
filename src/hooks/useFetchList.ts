import { DependencyList, useMemo } from "react";
import { useFetchData } from "./useFetchData";

type WithName = {
  name: string;
};

export function useFetchList<ItemT extends WithName>(
  requestFunction: () => Promise<ItemT[]>,
  searchTerm?: string,
  dependencies: DependencyList = [],
) {
  const { data, isLoading, error } = useFetchData(
    requestFunction,
    dependencies,
  );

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
