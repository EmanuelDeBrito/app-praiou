import { PostType } from "@/domain/repositories/post/post";

export const posts: PostType[] = [
  {
    id: 1,
    userId: 1,
    image: require("./images/post/pescadores.jpg"),
    description:
      "Lorem ipsum dolor sit amet consectetur. Faucibus lectus parturient ante sapien scelerisque nisi.",
    city: "Itanhaém",
    beach: "Praia dos Pescadores",
    time: "45m",
  },
  {
    id: 2,
    userId: 2,
    image: require("./images/post/orla.jpg"),
    description:
      "Lorem ipsum dolor sit amet consectetur. Faucibus lectus parturient ante sapien scelerisque nisi. Tempor pellentesque eu commodo amet aliquam bibendum viverra. Scelerisque orci a tristique lectus urna neque lorem.",
    city: "Itanhaém",
    beach: "Centro",
    time: "10m",
  },
  {
    id: 3,
    userId: 1,
    image: require("./images/post/centro.jpg"),
    description:
      "Lorem ipsum dolor sit amet consectetur. Morbi arcu a diam elementum a faucibus tristique. Tempor pellentesque eu commodo amet aliquam bibendum viverra.",
    city: "Itanhaém",
    beach: "Centro",
    time: "2h",
  },
  {
    id: 4,
    userId: 2,
    image: require("./images/post/cama-anchieta.jpg"),
    description:
      "Lorem ipsum dolor sit amet consectetur. Scelerisque orci a tristique lectus urna neque lorem.",
    city: "Itanhaém",
    beach: "Cibratel",
    time: "1h",
  },
  {
    id: 5,
    userId: 1,
    image: require("./images/post/por-do-sol.jpg"),
    description: "Lorem ipsum dolor sit amet consectetur.",
    city: "Itanhaém",
    beach: "Centro",
    time: "50m",
  },
];
