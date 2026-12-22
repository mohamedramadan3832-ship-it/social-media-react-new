import type { CommentCreator } from "./CommentCreator";

export interface CreatedComment {
  _id: string;
  content:string;
  commentCreator:CommentCreator
  post:string;
  parentComment:string|null;
  likes: string[];
  createdAt: string;
  likesCount: number;
  isReply:boolean;
  id: string;
}