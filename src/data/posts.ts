import { PostType } from "@/types/post";

export const posts: PostType[] = [
  {
    id: 1,
    userId: 1,
    image: require("./images/post/pescadores.jpg"),
    description: "Lorem ipsum",
  },
  {
    id: 2,
    userId: 1,
    image: require("./images/post/orla.jpg"),
    description: "Lorem ipsum dolor sit amet",
  },
  {
    id: 3,
    userId: 1,
    image: require("./images/post/centro.jpg"),
    description: "Lorem ipsum dolor sit amet",
  },
  {
    id: 4,
    userId: 1,
    image: require("./images/post/cama-anchieta.jpg"),
    description: "Lorem ipsum dolor sit amet",
  },
  {
    id: 5,
    userId: 2,
    image: require("./images/post/por-do-sol.jpg"),
    description: "Lorem ipsum dolor sit amet",
  },
];
