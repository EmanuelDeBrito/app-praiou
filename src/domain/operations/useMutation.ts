import { useState } from "react";

type UseMutationReturn<DataT, VariablesT> = {
  mutate: (variable: VariablesT) => Promise<DataT | void>;
  isLoading: boolean;
  error: unknown;
};

type UseMutationParams<DataT, VariablesT> = {
  mutateFn: (variables: VariablesT) => Promise<DataT>;
  onSuccess?: (data: DataT) => void;
  onError?: (error: unknown) => void;
};

export function useMutation<DataT, VariablesT>({
  mutateFn,
  onSuccess,
  onError,
}: UseMutationParams<DataT, VariablesT>): UseMutationReturn<DataT, VariablesT> {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  async function mutate(variables: VariablesT) {
    try {
      setIsLoading(true);
      setError(null);
      const request = await mutateFn(variables);
      onSuccess?.(request);
    } catch (error) {
      onError?.(error);
      setError(error);
    } finally {
      setIsLoading(false);
    }
  }

  return {
    mutate: mutate,
    isLoading: isLoading,
    error: error,
  };
}
