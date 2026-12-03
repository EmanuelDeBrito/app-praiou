import { Image } from "react-native";
import { Box } from "./Box";

export const Logo = () => {
  return (
    <Box alignItems={"center"}>
      <Image source={require("@/assets/images/logo.png")} resizeMode="cover" />
    </Box>
  );
};
