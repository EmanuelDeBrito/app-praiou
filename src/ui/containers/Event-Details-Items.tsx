import { Box } from "@/ui/components/Box";
import { EventInfoItem } from "@/ui/components/Event-Info-Item";

type Props = {
  city: string;
  beach: string;
  date: string;
  hour: string;
  peopleQuantity: number;
};

export const EventDetailsItems = ({
  city,
  beach,
  date,
  hour,
  peopleQuantity,
}: Props) => {
  return (
    <Box
      flexDirection={"row"}
      justifyContent={"space-between"}
      alignItems={"center"}
      gap="s10"
      paddingHorizontal="s16"
    >
      <EventInfoItem iconName="earth-outline" label={city} />
      <EventInfoItem iconName="location-outline" label={beach} />
      <EventInfoItem iconName="calendar-clear-outline" label={date} />
      <EventInfoItem iconName="time-outline" label={hour} />
      <EventInfoItem
        iconName="person-outline"
        label={peopleQuantity + " part"}
      />
    </Box>
  );
};
