import express from 'express'
import postController from '../../controllers/post-controller.js'
import { postImageUpload } from '../../config/multer.js'
import authMiddleware from '../../middleware/authMiddleware.js'


const postRouter = express.Router()

postRouter.get('/all',authMiddleware,postController.getAllPost)
postRouter.get('/:id',postController.getPost)
postRouter.post('/create',postImageUpload.array('images',4),authMiddleware,postController.createPost)
postRouter.post('/:id/comment',authMiddleware,postController.createComment)
postRouter.post('/:id/like',authMiddleware,postController.togglePostLike)
postRouter.post('/comment/:id/like',authMiddleware,postController.toggleCommentLike)
postRouter.post('/comment/:id/comment',authMiddleware,postController.nestedComment)

export default postRouter