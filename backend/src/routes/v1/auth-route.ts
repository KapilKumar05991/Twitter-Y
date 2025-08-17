import express from 'express'
import authController from '../../controllers/auth-controller.js'
import authMiddleware from '../../middleware/authMiddleware.js'



const authRouter = express.Router()

authRouter.post('/signup',authController.signup)
authRouter.post('/signin',authController.login)
authRouter.get('/me',authMiddleware,authController.me)
authRouter.get('/logout',authMiddleware,authController.logout)

export default authRouter