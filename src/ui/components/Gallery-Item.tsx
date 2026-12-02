import { useAppTheme } from "@/ui/theme/useAppTheme";
import { Image, ImageStyle } from "react-native";

type Props = {
  image: number;
  width?: ImageStyle["width"];
  height?: ImageStyle["height"];
};

export const GalleryItem = ({ image, width = 120, height = 120 }: Props) => {
  const { borderRadii } = useAppTheme();

  return (
    <Image
      source={image}
      style={{
        width: width,
        height: height,
        borderRadius: borderRadii.b5,
      }}
      resizeMode="cover"
    />
  );
};
