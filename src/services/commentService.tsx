
import axios from "axios"
import type { commentsResponse, CreateCommentRespones } from "../types/responses"

class CommentService {


    #baseURL = "https://route-posts.routemisr.com"



    async getPostComments(postId: string): Promise<commentsResponse> {
        const { data } = await axios.get(this.#baseURL + "/posts/" + postId + "/comments", {
            headers: {
                token: localStorage.getItem("token")
            }
        })
        return data;
    }



    async createComment(postId: string, commentContent: string): Promise<CreateCommentRespones> {
        const formData = new FormData()
        formData.set("content", commentContent)

        const { data } = await axios.post(this.#baseURL + "/posts/" + postId + "/comments", formData, {
            headers: {
                token: localStorage.getItem("token")
            }
        })
        return data;
    }







async deleteComment(postId: string, commentId: string) {
    const { data } = await axios.delete(this.#baseURL + "/posts/" + postId + "/comments/" + commentId, {
        headers:{
        token: localStorage.getItem("token")
    }
    } )
return data
    
}

// Keep the old method name working for any existing callers.
async deletComment(postId: string, commentId: string) {
    return this.deleteComment(postId, commentId);
}
async updateComment(postId: string, commentId: string, formData: FormData) {
    const {data}= await axios.put(this.#baseURL+"/posts/"+ postId +"/comments/"+ commentId, formData,{
        headers:{
            token: localStorage.getItem("token")
        }
    })
return data;

}

async updataComment(postId: string, commentId: string, formData: FormData) {
    return this.updateComment(postId, commentId, formData);
}




}

export const commentService = new CommentService()
