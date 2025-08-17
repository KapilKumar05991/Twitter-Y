import BaseRepository from "./base-repository.js";
import Post from '../models/post.js'


class PostRepository extends BaseRepository {
    constructor(){
        super(Post)
    }
    async getPostById(id){
        try {
            const res = await this.model.findById(id)
            .populate('user')
            .populate({
                path : 'comments',
                populate : {
                    path : 'user'
                }
            })
            .populate({
                path:'likes'
            })
            return res
        } catch (error) {
            console.log(error)
            console.log('error in post repository')
            throw error
        }
    }
    async getPostsById(id){
        try {
            const res = await this.model.find({user:id})
            .populate('likes')
            .sort({createdAt : -1})
            return res
        } catch (error) {
            console.log('error in post repository')
            throw error
        }
    }
    async getPosts() {
        try {
            const res = await this.model.find({})
            .populate('user')
            .populate('likes')
            .sort({createdAt : -1})
            return res
        } catch (error) {
            console.log('error in post repository')
            throw error
        }
    }
}

export default PostRepository