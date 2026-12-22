/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from "react";
import type { Post } from "../interfaces/post";
import { postsService } from "../services/postServices";
import CreatPost from "../components/CreatPost";
import { addToast } from "@heroui/react";
import { commentService } from "../services/commentService";
import PostCard from "../components/postCard";





export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);

  async function getPosts() {
    const response = await postsService.getAllPosts()
    setPosts(response.data.posts)
  }

  useEffect(() => {
    getPosts();
  }, []
  )

  async function deletePost(postId: string) {
    const response = await postsService.deletePost(postId)
    getPosts();
    addToast({
      title: "Success",
      description: "Post delete Successfully",
      color: "success",
    })
  }

  async function deleteComment(postId: string, commentId: string) {
    await commentService.deleteComment(postId, commentId);
    getPosts();
  }


  return (
    <div>
      <div className="container mx-auto grid gap-8">
        <CreatPost getPosts={getPosts} />
        {posts?.map((post) => {
          return <PostCard {...post}
          deleteComment={deleteComment} 
            deletePost={deletePost}
            getPosts={getPosts}
            />;
        })}

      </div>
    </div>
  );
}
