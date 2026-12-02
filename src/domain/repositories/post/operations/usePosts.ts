import { useQuery } from "@/domain/operations/useQuery";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";
import { PostType } from "../post";

type UsePostsReturn = {
  posts?: PostType[];
  isLoading: boolean;
  error: unknown;
};

export const usePosts = (): UsePostsReturn => {
  const { posts } = useRepositoryContext();

  const { data, isLoading, error } = useQuery(() => posts.getAllPosts(), []);

  return {
    posts: data,
    isLoading: isLoading,
    error: error,
  };
};
