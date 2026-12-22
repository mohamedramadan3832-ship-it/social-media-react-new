/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { postsService } from "../services/postServices";
import type { Post } from "../interfaces/post";

import LoadingScreen from "../components/LoadingScreen";
import { commentService } from "../services/commentService";
import type { Comment } from "../interfaces/Comment";
import PostCard from "../components/postCard";

export default function PostDetails() {
    const { postId } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState<Post>();
    const [comments, setComments] = useState<Comment[]>([])

    async function getPostDetails() {
        const response = await postsService.getPostDetails(postId!);
        setPost(response.data.post);
    }

    async function getPostComments() {
        const response = await commentService.getPostComments(postId!)
        setComments(response.data.comments)
    }

    async function refreshDetails() {
        await Promise.all([getPostDetails(), getPostComments()]);
    }

    async function deletePost(postIdToDelete: string) {
        await postsService.deletePost(postIdToDelete);
        navigate("/");
    }

    async function deleteComment(postIdToUpdate: string, commentId: string) {
        await commentService.deleteComment(postIdToUpdate, commentId);
        await getPostComments();
    }


    useEffect(() => {
        refreshDetails();
    }, [getPostComments, getPostDetails]);



    return (
        <div>
            {post ? (
                <PostCard
                    comments={comments}
                    {...post}
                    deletePost={deletePost}
                    deleteComment={deleteComment}
                    getPosts={refreshDetails}
                />
            ) : <LoadingScreen />}
        </div>
    );

    
    }
