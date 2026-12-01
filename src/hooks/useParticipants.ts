import { events } from "@/data/events";
import { users } from "@/data/users";

export const useParticipants = (eventId: number) => {
  let event = events.find((event) => event.id === eventId);

  let participantsList = users.filter((user) =>
    event?.participants.includes(user.id),
  );

  return { participantsList };
};
