import { posts } from "@/data/posts";
import { IPostRepository } from "@/domain/repositories/post/IPostRepository";
import { PostType } from "@/domain/repositories/post/post";

export class InMemoryPostRepository implements IPostRepository {
  async getAllPosts(): Promise<PostType[]> {
    let postsList = [...posts];

    // console.log(postsList);

    return postsList;
  }
  async getMyPosts(userId: number): Promise<PostType[]> {
    let postsList = [...posts];

    postsList = postsList.filter((post) => post.userId === userId);

    // console.log(postsList);

    return postsList;
  }
}
