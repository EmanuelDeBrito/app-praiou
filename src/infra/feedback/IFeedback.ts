export type FeedbackProps = {
  title: string;
  description?: string;
};

export interface IFeedback {
  send(feedback: FeedbackProps): void;
}
