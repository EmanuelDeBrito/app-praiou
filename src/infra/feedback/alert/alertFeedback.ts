import { Alert } from "react-native";
import { FeedbackProps, IFeedback } from "../IFeedback";

const send = (feedback: FeedbackProps) => {
  Alert.alert(feedback.title, feedback.description);
};

export const alertFeedback: IFeedback = {
  send: send,
};
