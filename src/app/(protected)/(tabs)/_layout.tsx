import { Icon } from "@/ui/components/Icon";
import { useAppTheme } from "@/ui/theme/useAppTheme";
import { Tabs } from "expo-router";

const TabsLayout = () => {
  const { colors } = useAppTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.text,
        tabBarStyle: {
          height: 65,
          paddingTop: 6,
          backgroundColor: colors.yellow1,
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarIconStyle: {
          height: 30,
          width: 30,
          marginBottom: 2,
        },
        tabBarLabelStyle: {
          fontFamily: "SpaceGroteskMedium",
          fontSize: 12,
          color: colors.text,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => {
            return (
              <Icon
                name={focused ? "home" : "home-outline"}
                color="text"
                size={28}
              />
            );
          },
        }}
      />
      <Tabs.Screen
        name="events"
        options={{
          title: "Eventos",
          tabBarIcon: ({ focused }) => {
            return (
              <Icon
                name={focused ? "file-tray" : "file-tray-outline"}
                color="text"
                size={28}
              />
            );
          },
        }}
      />
      <Tabs.Screen
        name="add-events"
        options={{
          title: "Criar Evento",
          tabBarIcon: ({ focused }) => {
            return (
              <Icon
                name={focused ? "add-circle" : "add-circle-outline"}
                color="text"
                size={28}
              />
            );
          },
        }}
      />
      <Tabs.Screen
        name="feed"
        options={{
          title: "Feed",
          tabBarIcon: ({ focused }) => {
            return (
              <Icon
                name={focused ? "people" : "people-outline"}
                color="text"
                size={28}
              />
            );
          },
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Perfil",
          tabBarIcon: ({ focused }) => {
            return (
              <Icon
                name={focused ? "person" : "person-outline"}
                color="text"
                size={28}
              />
            );
          },
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
