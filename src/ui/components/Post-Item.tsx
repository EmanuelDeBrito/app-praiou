import { useUser } from "@/domain/repositories/user/operations/useUser";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { Image, Pressable } from "react-native";
import { Box } from "./Box";
import { Icon } from "./Icon";
import { Text } from "./Text";

type Props = {
  userId: number;
  city: string;
  beach: string;
  time: string;
  description: string;
  image: number | string;
};

export const PostItem = ({
  userId,
  city,
  beach,
  time,
  description,
  image,
}: Props) => {
  const { spacing, borderRadii } = useAppTheme();
  const { user } = useUser({ userId: userId });

  return (
    <Box gap="s14">
      <Box flexDirection={"row"} alignItems={"center"} gap="s10">
        <Image
          source={
            typeof user?.avatar === "number"
              ? user?.avatar
              : { uri: user?.avatar }
          }
          style={{
            width: 50,
            height: 50,
            borderRadius: borderRadii.rounded,
          }}
          resizeMode="cover"
        />
        <Box gap="s4">
          <Text variant="text15">{user?.name}</Text>
          <Text variant="text10" opacity={0.4}>
            {city}, {beach} • Há {time}
          </Text>
        </Box>
      </Box>

      <Text variant="description">{description}</Text>

      <Image
        source={typeof image === "number" ? image : { uri: image }}
        style={{
          width: "100%",
          height: 220,
          borderRadius: borderRadii.b10,
        }}
        resizeMode="cover"
      />

      <Box
        flexDirection={"row"}
        justifyContent={"space-between"}
        alignItems={"center"}
        paddingHorizontal="s6"
      >
        <Box flexDirection={"row"} alignItems={"center"} gap="s10">
          <Pressable
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: spacing.s4,
            }}
          >
            <Icon name="thumbs-up-outline" size={24} />
          </Pressable>
          <Pressable
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: spacing.s4,
            }}
          >
            <Icon name="thumbs-down-outline" size={24} />
          </Pressable>
        </Box>
        <Pressable>
          <Icon name="share-outline" size={24} />
        </Pressable>
      </Box>
    </Box>
  );
};
