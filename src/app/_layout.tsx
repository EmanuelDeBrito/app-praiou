import { AuthContextProvider } from "@/domain/repositories/auth/Auth-Context";
import { alertFeedback } from "@/infra/feedback/alert/alertFeedback";
import { FeedbackProvider } from "@/infra/feedback/Feedback-Provider";
import { inMemoryRepository } from "@/infra/repositories/inMemory";
import { RepositoryProvider } from "@/infra/repositories/Repository-Provider";
import { AsyncStorage } from "@/infra/storage/asyncStorage/asyncStorage";
import { StorageProvider } from "@/infra/storage/Storage-Provider";
import theme from "@/ui/theme/theme";
import { ThemeProvider } from "@shopify/restyle";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "react-native";

SplashScreen.preventAutoHideAsync();

if (__DEV__) {
  require("../../ReactotronConfig");
}

const RootLayout = () => {
  const [loaded] = useFonts({
    SpaceGroteskLight: require("../../assets/fonts/SpaceGrotesk-Light.ttf"),
    SpaceGroteskRegular: require("../../assets/fonts/SpaceGrotesk-Regular.ttf"),
    SpaceGroteskMedium: require("../../assets/fonts/SpaceGrotesk-Medium.ttf"),
    SpaceGroteskSemiBold: require("../../assets/fonts/SpaceGrotesk-SemiBold.ttf"),
    SpaceGroteskBold: require("../../assets/fonts/SpaceGrotesk-Bold.ttf"),
  });

  if (!loaded) {
    return null;
  }

  return (
    <StorageProvider value={AsyncStorage}>
      <AuthContextProvider>
        <FeedbackProvider value={alertFeedback}>
          <RepositoryProvider value={inMemoryRepository}>
            <ThemeProvider theme={theme}>
              <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="(protected)" />
                <Stack.Screen name="sign-in" />
                <Stack.Screen name="sign-up" />
                <Stack.Screen name="send-email" />
                <Stack.Screen name="verify-code" />
                <Stack.Screen name="reset-password" />
              </Stack>
              <StatusBar barStyle="dark-content" />
            </ThemeProvider>
          </RepositoryProvider>
        </FeedbackProvider>
      </AuthContextProvider>
    </StorageProvider>
  );
};

export default RootLayout;
