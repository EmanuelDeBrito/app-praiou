import { createContext, useContext } from "react";
import { IStorage } from "./IStorage";

const StorageContext = createContext<IStorage>({} as IStorage);

export const FeedbackProvider = StorageContext.Provider;

export const useStorageContext = (): IStorage => {
  const context = useContext(StorageContext);

  if (!context) {
    throw new Error(
      "O CONTEXTO do Storage precisa estar dentro de um PROVIDER para ser utilizado.",
    );
  }

  return context;
};
