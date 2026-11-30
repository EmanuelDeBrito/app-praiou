import { posts } from "@/data/posts";

export const usePosts = (userId: number) => {
  let postsList = [...posts];

  postsList = postsList.filter((post) => post.userId === userId);

  return { posts: postsList };
};
