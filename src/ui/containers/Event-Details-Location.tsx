import { useLocation } from "@/domain/repositories/beach/operations/useLocation";
import { Box } from "@/ui/components/Box";
import { Text } from "@/ui/components/Text";
import MapView from "react-native-maps";

type Props = {
  beachId: string;
};

export const EventDetailsLocation = ({ beachId }: Props) => {
  const { location, isLoading } = useLocation({ beachId });

  return (
    <Box gap="s10" paddingHorizontal="s16">
      <Text variant="notFound">Localização</Text>
      <Box width={"100%"} height={200} borderRadius="b5" overflow={"hidden"}>
        <MapView
          style={{ flex: 1 }}
          initialRegion={{
            latitude: location?.latitude as number,
            longitude: location?.longitude as number,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        />
      </Box>
    </Box>
  );
};
