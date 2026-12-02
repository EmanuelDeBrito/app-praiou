import { UserType } from "@/domain/repositories/user/user";

export const users: UserType[] = [
  {
    id: 1,
    name: "Wally West",
    email: "wallywest@gmail.com",
    avatar: require("./images/avatar/avatar.jpg"),
    token: "123",
  },
  {
    id: 2,
    name: "Barry Allen",
    email: "barryallen@gmail.com",
    avatar: require("./images/avatar/barry.jpg"),
    token: "123",
  },
  {
    id: 3,
    name: "Bruce Wayne",
    email: "brucewayne@gmail.com",
    avatar: require("./images/avatar/bruce.jpg"),
    token: "123",
  },
  {
    id: 4,
    name: "Tony Stark",
    email: "tonystark@gmail.com",
    avatar: require("./images/avatar/tony.jpg"),
    token: "123",
  },
  {
    id: 5,
    name: "Carol Danvers",
    email: "caroldanvers@gmail.com",
    avatar: require("./images/avatar/carol.jpg"),
    token: "123",
  },
];
