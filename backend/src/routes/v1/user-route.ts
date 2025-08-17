import { Router } from "express";
import authMiddleware from "../../middleware/authMiddleware.js";
import userController from "../../controllers/user-controller.js";
import { profileImageUpload } from '../../config/multer.js'

const userRouter = Router()

userRouter.put('/profile/edit',profileImageUpload.single('image'),authMiddleware,userController.update)
userRouter.get('/user/follow/:id',authMiddleware)
userRouter.get('/posts',authMiddleware,userController.getUserPosts)
export default userRouter