import { CreatedPost } from './../interfaces/CreatedPost';

/* eslint-disable @typescript-eslint/no-unused-vars */
import type { Post } from "../interfaces/post";
import type { CommentsPagination, pagination } from "./pagination";
import type { Comment } from '../interfaces/Comment';
import type { CreatedPost } from "../interfaces/CreatedPost";
import type { CreatedComment } from '../interfaces/createdComment';

export type postsResponse = {
    success: boolean;
    message: boolean;
    data: {
        posts: Post[];
    };
    meta: {
        pagination: pagination;
    };
}



export type SinglePostResponse = {
    sucusse: boolean;
    message: string;
    data: {
        post: Post;
    };
}


export type commentsResponse = {
    sucusse: boolean;
    message: string;
    data: {
        comments: Comment[];
    };
    meta: {
        pagination: CommentsPagination;
    };
}



export type CreatePostResponse = {
    sucusse: boolean;
    message: string;
    data: {
        post: CreatedPost;
    };
}
export type DeletePostResponse = CreatePostResponse;

export type CreateCommentRespones = {
    success: boolean;
    messge: string;
    data: {
        comment: CreatedComment;
    };
}



