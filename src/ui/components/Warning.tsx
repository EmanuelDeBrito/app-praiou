import { Text } from "./Text";

type Props = {
  label: string;
  bold: string;
};

export const Warning = ({ label, bold }: Props) => {
  return (
    <Text variant="text15" alignSelf="center">
      {label} <Text variant="underline15">{bold}</Text>
    </Text>
  );
};
