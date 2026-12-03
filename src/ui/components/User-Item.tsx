import { useAppTheme } from "@/ui/theme/useAppTheme";
import { Dispatch, SetStateAction, useState } from "react";
import { Image, Pressable } from "react-native";
import { Box } from "./Box";
import { Text } from "./Text";

type Props = {
  id: number;
  avatar: number | string;
  name: string;
  email: string;
};

export const UserItem = ({ id, name, email, avatar }: Props) => {
  const { borderRadii } = useAppTheme();

  const [isFriend, setIsFriend] = useState(false);

  return (
    <Box
      flexDirection={"row"}
      justifyContent={"space-between"}
      alignItems={"center"}
    >
      <Box flexDirection={"row"} alignItems={"center"} gap="s10">
        <Image
          source={typeof avatar === "number" ? avatar : { uri: avatar }}
          style={{
            width: 60,
            height: 60,
            borderRadius: borderRadii.rounded,
          }}
          resizeMode="cover"
        />
        <Box gap="s4">
          <Text variant="notFound">{name}</Text>
          <Text variant="text12" opacity={0.4}>
            {email}
          </Text>
        </Box>
      </Box>

      <UserItemButton
        userId={id}
        isFriend={isFriend}
        setIsFriend={setIsFriend}
      />
    </Box>
  );
};

type UserItemButtonProps = {
  userId: number;
  isFriend: boolean;
  setIsFriend: Dispatch<SetStateAction<boolean>>;
};

const UserItemButton = ({
  userId,
  isFriend,
  setIsFriend,
}: UserItemButtonProps) => {
  const { colors, opacity } = useAppTheme();

  const onPress = () => {
    console.log("ID do usuário: " + userId);
    setIsFriend(!isFriend);
  };

  return (
    <Pressable onPress={onPress}>
      <Box
        paddingVertical="s4"
        paddingHorizontal="s26"
        borderRadius="rounded"
        style={{
          backgroundColor: isFriend ? opacity.userItemButton : colors.text,
        }}
      >
        <Text
          variant="placeholder"
          color={isFriend ? "text" : "background"}
          opacity={1}
        >
          {isFriend ? "Rem" : "Add"}
        </Text>
      </Box>
    </Pressable>
  );
};
