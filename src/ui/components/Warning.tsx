import { Link, LinkProps } from "expo-router";
import { Text } from "./Text";

type Props = {
  label: string;
  bold: string;
  href: LinkProps["href"];
};

export const Warning = ({ label, bold, href }: Props) => {
  return (
    <Link href={href} asChild>
      <Text variant="text15" alignSelf="center">
        {label} <Text variant="underline15">{bold}</Text>
      </Text>
    </Link>
  );
};
