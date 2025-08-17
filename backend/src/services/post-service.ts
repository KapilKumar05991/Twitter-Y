import { PostRepository } from "../repository/index.js";
import CommentService from "./comment-service.js";
import LikeService from "./like-service.js";

class PostService {
    postRepository:any
    likeService:any
    commentService:any
    constructor(){
        this.postRepository = new PostRepository()
        this.likeService = new LikeService()
        this.commentService = new CommentService()
    }

    async getPostById(id){
        try {
            const res = await this.postRepository.getPostById(id);
            return res
        } catch (error) {
            console.log('error in post-service')
            throw error
        }

    }
    async createPost(data) {
        try {
            const res = await this.postRepository.create(data)
            return res
        } catch (error) {
            console.log('error in post-service')
            throw error
        }
    }
    async createComment(modelType,modelId,text,userId){
        try {
            const res = await this.commentService.createComment(modelType,modelId,text,userId);
            return res
        } catch (error) {
            console.log('error in post-service')
            throw error
        }
    }
    async addOrRemoveLike(modelType,modelId,userId){
        try {
            const active = await this.likeService.addOrRemoveLike(modelType,modelId,userId)
            return active
        } catch (error) {
            console.log('error in post-service')
            throw error
        }
    }
    async getAllPosts() {
        try {
            const res = await this.postRepository.getPosts()
            return res
        } catch (error) {
            console.log('error in post-service')
            throw error
        }
    }
}

export default PostService