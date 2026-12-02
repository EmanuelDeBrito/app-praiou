import { useParticipants } from "@/domain/repositories/user/operations/useParticipants";
import { UserType } from "@/domain/repositories/user/user";
import { Box } from "@/ui/components/Box";
import { Container } from "@/ui/components/Container";
import { IconButton } from "@/ui/components/Icon-Button";
import { NotFound } from "@/ui/components/Not-Found";
import { UserItem } from "@/ui/components/User-Item";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { router, useLocalSearchParams } from "expo-router";
import { ListRenderItemInfo } from "react-native";
import Animated, { FadingTransition } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ParticipantsScreen = () => {
  const { id } = useLocalSearchParams();
  const { spacing } = useAppTheme();
  const { top, bottom } = useSafeAreaInsets();

  const { participants } = useParticipants({ eventId: parseInt(id as string) });

  const renderItem = ({ item }: ListRenderItemInfo<UserType>) => {
    return (
      <UserItem
        id={item.id}
        avatar={item.avatar}
        name={item.name}
        email={item.email}
      />
    );
  };

  return (
    <Container style={{ paddingTop: spacing.s20 + top }}>
      <Box alignItems={"flex-start"}>
        <IconButton iconName="arrow-back-outline" onPress={router.back} />
      </Box>

      <Animated.FlatList
        itemLayoutAnimation={FadingTransition.duration(400)}
        data={participants}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          gap: spacing.s20,
          paddingTop: spacing.s30,
          paddingBottom: bottom,
        }}
        ListEmptyComponent={<NotFound label="Nenhum participante encontrado" />}
      />
    </Container>
  );
};

export default ParticipantsScreen;
