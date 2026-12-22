/* eslint-disable @typescript-eslint/no-unused-expressions */

import axios from "axios";
import type {  CreatePostResponse, DeletePostResponse, postsResponse, SinglePostResponse } from "../types/responses";



class PostsService {

    #besURL = "https://route-posts.routemisr.com"


    async getAllPosts(): Promise<postsResponse> {
        const { data } = await axios
            .get("https://route-posts.routemisr.com/posts", {
                headers: {
                    token: localStorage.getItem("token"),
                },
            })

        return data;
    }

    async getPostDetails(postId: string): Promise<SinglePostResponse> {
        const { data } = await axios
            .get(this.#besURL + "/posts/" + postId, {
                headers: {
                    token: localStorage.getItem("token"),
                },
            })
        return data;
    }




    async createPots(caption: string, file: File | null): Promise<CreatePostResponse> {
        const formData = new FormData()
        caption && formData.set("body", caption)
        file && formData.set("image", file)

        const { data } = await axios.post(this.#besURL + "/posts", formData, {
            headers: {
                token: localStorage.getItem("token")
            }
        })
        return data;
    }

    async deletePost(postId: string): Promise<DeletePostResponse> {
        const { data } = await axios.delete(this.#besURL + "/posts/" + postId, {
            headers: {
                token: localStorage.getItem("token")
            }
        })
        return data
    }


}


export const postsService = new PostsService();
