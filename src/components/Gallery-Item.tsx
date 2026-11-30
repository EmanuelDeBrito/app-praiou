import { useAppTheme } from "@/theme/useAppTheme";
import { Image } from "react-native";

type Props = {
  image: number;
};

export const GalleryItem = ({ image }: Props) => {
  const { borderRadii } = useAppTheme();

  return (
    <Image
      source={image}
      style={{
        width: 120,
        height: 120,
        borderRadius: borderRadii.b5,
      }}
      resizeMode="cover"
    />
  );
};
