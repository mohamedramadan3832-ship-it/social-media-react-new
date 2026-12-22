import type { Comment } from "./Comment";

export interface Post {
  _id: string;
  body: string;
  image: string;
  privacy: 'public' | 'private';
  user: {
    _id: string;
    name: string;
    username: string;
    photo: string;
  };
  sharedPost: Post | null;
  likes: string[];
  createdAt: string;
  commentsCount: number;
  topComment: Comment ;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
  bookmarked: boolean;
}