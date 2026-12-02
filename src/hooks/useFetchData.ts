import { DependencyList, useEffect, useState } from "react";

type UseFetchDataReturn<DataT> = {
  data?: DataT;
  isLoading: boolean;
  error: unknown;
};

export function useFetchData<DataT>(
  requestFunction: () => Promise<DataT>,
  dependencies: DependencyList = [],
): UseFetchDataReturn<DataT> {
  const [data, setData] = useState<DataT>();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  async function fetchData() {
    try {
      setIsLoading(true);
      const _data = await requestFunction();
      setData(_data);
    } catch (error) {
      setError(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, [dependencies]);

  return {
    data: data,
    isLoading: isLoading,
    error: error,
  };
}
