import { ThemeColors } from "@/ui/theme/theme";
import { Pressable } from "react-native";
import { Box } from "./Box";
import { Icon, IoniconsName } from "./Icon";

type Props = {
  iconName: IoniconsName;
  iconColor?: ThemeColors;
  iconSize?: number;
  background?: ThemeColors;
  onPress: () => void;
};

export const IconButton = ({
  iconName,
  iconColor = "background",
  iconSize = 24,
  background = "text",
  onPress,
}: Props) => {
  return (
    <Pressable onPress={onPress}>
      <Box
        justifyContent={"center"}
        alignItems={"center"}
        padding="s6"
        backgroundColor={background}
        borderRadius="rounded"
      >
        <Icon name={iconName} color={iconColor} size={iconSize} />
      </Box>
    </Pressable>
  );
};
