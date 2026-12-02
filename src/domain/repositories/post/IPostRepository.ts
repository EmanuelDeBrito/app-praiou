import { PostType } from "./post";

export interface IPostRepository {
  getAllPosts(): Promise<PostType[]>;
  getMyPosts(userId: number): Promise<PostType[]>;
}
