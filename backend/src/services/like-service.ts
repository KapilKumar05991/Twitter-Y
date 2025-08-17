import { LikeRepository, PostRepository, CommentRepository } from "../repository/index.js"

class LikeService {
    likeRepository: any
    postRepository: any
    commentRepository: any
    constructor() {
        this.likeRepository = new LikeRepository()
        this.postRepository = new PostRepository()
        this.commentRepository = new CommentRepository();
    }
    async addOrRemoveLike(modelType, modelId, userId) {

        try {
            let parent = null
            if (modelType == 'Post') {
                parent = await this.postRepository.getPostById(modelId);

            } else if (modelType == 'Comment') {
                parent = await this.commentRepository.getCommentById(modelId);
            }

            const likeExist = await this.likeRepository.read({
                parent: modelId,
                user: userId
            })

            if (likeExist) {
                //@ts-ignore
                parent.likes.pull(likeExist._id)
                //@ts-ignore
                await parent.save()
                await likeExist.deleteOne()
                return false
            } else {
                const newLike = await this.likeRepository.create({
                    docModel: modelType,
                    parent: modelId,
                    user: userId
                })
                //@ts-ignore
                parent.likes.push(newLike._id)
                //@ts-ignore
                await parent.save();
                return true
            }
        } catch (error) {
            console.log('Error in like service')
            throw error
        }
    }
}

export default LikeService