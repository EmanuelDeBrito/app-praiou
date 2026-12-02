import { createContext, useContext } from "react";
import { IFeedback } from "./IFeedback";

const FeedbackContext = createContext<IFeedback>({} as IFeedback);

export const FeedbackProvider = FeedbackContext.Provider;

export const useFeedbackContext = (): IFeedback => {
  const context = useContext(FeedbackContext);

  if (!context) {
    throw new Error(
      "O CONTEXTO do Feedback precisa estar dentro de um PROVIDER para ser utilizado.",
    );
  }

  return context;
};
