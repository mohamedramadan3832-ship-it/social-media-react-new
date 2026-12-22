import type { Post } from "../../interfaces/post";
import { postsService } from "../../services/postServices";

class ProfileService {
    /** Returns the user's own posts, newest first (like a Facebook timeline). */
    async getPostsByUser(userId: string): Promise<Post[]> {
        const response = await postsService.getAllPosts();
        const posts: Post[] = response.data.posts ?? [];

        return posts
            .filter((post) => post.user?._id === userId || post.user?.id === userId)
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
}





export const profileService = new ProfileService();









K5V05204