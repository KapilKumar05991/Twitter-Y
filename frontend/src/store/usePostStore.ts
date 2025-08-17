import type { Post } from "@/lib/types";
import axios from "../lib/axios";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

type state = {
    userPosts: Array<Post>
    feedPosts: Array<Post>
    post:Post
    isLoading: boolean
    error: string | null
    setUserPosts: () => Promise<{}>
    setFeedPosts: () => Promise<{}>
    setPost: (id:string) => Promise<{}>
}

export const usePostStore = create<state>()(
    devtools((set) => ({
        userPosts: null,
        feedPosts: null,
        isLoading: false,
        error: null,
        setUserPosts: async () => {
            try {
                set({ isLoading: true, error: null })
                const res = await axios.get('/users/posts');
                set({ userPosts: res.data.data, isLoading: false, error: null })
            } catch (error: any) {
                set({ isLoading: false, error: error.message })
            }
        },
        setFeedPosts: async() => {
            try {
                set({ isLoading: true, error: null })
                const res = await axios.get('/posts/all');
                set({ feedPosts: res.data.data, isLoading: false, error: null })
            } catch (error: any) {
                set({ isLoading: false, error: error.message })
            }
        },
        setPost: async(id) => {
            try {
                set({ isLoading: true, error: null })
                await new Promise((r)=>{
                    setTimeout(r,1000)
                })
                const res = await axios.get(`posts/${id}`);
                set({ post: res.data.data, isLoading: false, error: null })
            } catch (error: any) {
                set({ isLoading: false, error: error.message })
            }
        }
    }))
)