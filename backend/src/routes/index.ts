import express from 'express'
import authRouter from './v1/auth-route.js'
import postRouter from './v1/post-route.js'
import userRouter from './v1/user-route.js'


const apiRouter = express.Router()

apiRouter.use('/auth',authRouter)
apiRouter.use('/posts',postRouter)
apiRouter.use('/users',userRouter)

export default apiRouter