import { useQuery } from "@/domain/operations/useQuery";
import { useRepositoryContext } from "@/infra/repositories/Repository-Provider";
import { PostType } from "../post";

type Props = {
  userId: number;
};

type UseMyPostsReturn = {
  myPosts?: PostType[];
  isLoading: boolean;
  error: unknown;
};

export const useMyPosts = ({ userId }: Props): UseMyPostsReturn => {
  const { posts } = useRepositoryContext();

  const { data, isLoading, error } = useQuery(
    () => posts.getMyPosts(userId),
    [],
  );

  return {
    myPosts: data,
    isLoading: isLoading,
    error: error,
  };
};
