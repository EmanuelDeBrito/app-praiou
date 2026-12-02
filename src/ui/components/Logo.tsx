import { Image } from "react-native";
import { Box } from "./Box";

export const Logo = () => {
  return (
    <Box alignItems={"center"} mb="s34">
      <Image source={require("@/assets/images/logo.png")} resizeMode="cover" />
    </Box>
  );
};
