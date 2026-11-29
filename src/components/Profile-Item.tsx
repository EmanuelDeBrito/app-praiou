import { ThemeColors } from "@/theme/theme";
import { Box } from "./Box";
import { Divider } from "./Divider";
import { Icon, IoniconsName } from "./Icon";
import { Text } from "./Text";

type Props = {
  label: string;
  iconName: IoniconsName;
  iconColor?: ThemeColors;
  iconSize?: number;
  divider?: boolean;
};

export const ProfileItem = ({
  label,
  iconName,
  iconColor,
  iconSize = 32,
  divider,
}: Props) => {
  return (
    <Box gap="s16">
      <Box
        flexDirection={"row"}
        justifyContent={"space-between"}
        alignItems={"center"}
        width={"100%"}
      >
        <Box flexDirection={"row"} alignItems={"center"} gap="s16">
          <Icon name={iconName} color={iconColor} size={iconSize} />
          <Text variant="text20" color={iconColor}>
            {label}
          </Text>
        </Box>
        <Icon
          name="chevron-forward-outline"
          color={iconColor}
          size={iconSize}
        />
      </Box>
      {divider && <Divider marginVertical="s0" />}
    </Box>
  );
};
