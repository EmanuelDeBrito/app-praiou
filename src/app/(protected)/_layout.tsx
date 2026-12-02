import { useAuthContext } from "@/domain/repositories/auth/Auth-Context";
import { Redirect, Stack } from "expo-router";

const ProtectedLayout = () => {
  const { isReady, authUser } = useAuthContext();

  if (!isReady) {
    return null;
  }

  if (!authUser) {
    return <Redirect href="/sign-in" />;
  }

  return (
    <Stack
      screenOptions={{ headerShown: false, fullScreenGestureEnabled: true }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="beach/[id]" />
      <Stack.Screen name="events/[id]" />
      <Stack.Screen name="event-details/[id]" />
      <Stack.Screen name="gallery/[id]" />
      <Stack.Screen name="participants/[id]" />
    </Stack>
  );
};

export default ProtectedLayout;
