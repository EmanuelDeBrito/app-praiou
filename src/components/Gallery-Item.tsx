import { useAppTheme } from "@/theme/useAppTheme";
import { Image } from "react-native";

type Props = {
  image: number;
  width?: number;
  height?: number;
};

export const GalleryItem = ({ image, width = 120, height = 120 }: Props) => {
  const { borderRadii } = useAppTheme();

  return (
    <Image
      source={image}
      style={{
        width: { width },
        height: { height },
        borderRadius: borderRadii.b5,
      }}
      resizeMode="cover"
    />
  );
};
