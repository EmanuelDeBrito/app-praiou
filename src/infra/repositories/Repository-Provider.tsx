import { Repositories } from "@/domain/repositories/repositories";
import { createContext, useContext } from "react";

const RepositoryContext = createContext<Repositories>({} as Repositories);

export const RepositoryProvider = RepositoryContext.Provider;

export const useRepositoryContext = (): Repositories => {
  const context = useContext(RepositoryContext);

  if (!context) {
    throw new Error(
      "O CONTEXTO do repositório precisa estar dentro de um PROVIDER para ser utilizado.",
    );
  }

  return context;
};
