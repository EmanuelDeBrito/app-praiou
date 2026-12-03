import { useAppTheme } from "@/ui/theme/useAppTheme";
import { Image, ImageStyle } from "react-native";

type Props = {
  image: number | string;
  width?: ImageStyle["width"];
  height?: ImageStyle["height"];
};

export const GalleryItem = ({ image, width = 120, height = 120 }: Props) => {
  const { borderRadii } = useAppTheme();

  return (
    <Image
      source={typeof image === "number" ? image : { uri: image }}
      style={{
        width: width,
        height: height,
        borderRadius: borderRadii.b5,
      }}
      resizeMode="cover"
    />
  );
};
