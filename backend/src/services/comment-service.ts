import { CommentRepository, PostRepository } from '../repository/index.js'

class CommentService {
    commentRepository:any
    postRepository:any
    constructor(){
        this.commentRepository = new CommentRepository();
        this.postRepository = new PostRepository()
    }

    async createComment(modelType,modelId,text,userId) {
        try {
            let parent = null
            if(modelType == 'Post'){
                parent = await this.postRepository.getPostById(modelId);

            }else if(modelType == 'Comment') {
                parent = await this.commentRepository.getCommentById(modelId);
            }
            let comment = await this.commentRepository.create({
                    user:userId,
                    parent:modelId,
                    docModel:modelType,
                    text,
                    likes:[],
                    comments:[]
            })
            //@ts-ignore
            parent.comments.push(comment._id)
            //@ts-ignore
            await parent.save();
            comment = await comment.populate('user')
            return comment

        } catch (error) {
            console.log('error in comment service')
            throw error            
        }
    }
}

export default CommentService