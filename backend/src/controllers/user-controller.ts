import type { Request, Response } from "express";
import UserService from "../services/user-service.js";

const userService = new UserService()

const update = async (req:Request,res:Response) => {
    try {
        console.log(req.body)
        // @ts-ignore
        const id = req.user._id
        const {fullName,bio,location } = req.body
        const imageUrl = req.file?.path
        console.log(req.file?.path)
        
        const updatedUser = await userService.updateUser(id,{fullName,bio,location,imageUrl})
        console.log(updatedUser)
        
        return res.status(200).json({
            success: true,
            data: updatedUser,
            msg: 'profile updated',
            error: null
        })
    } catch (error) {
        return res.status(403).json({
            success: false,
            data: null,
            msg: 'profile updated',
            error: error
        })
    }
}

const getUserPosts = async (req: Request,res: Response) => {
    try {
        // @ts-ignore
        const id = req.user._id
        const posts = await userService.getPosts(id)
        return res.json({
            success: true,
            data: posts,
            msg: 'returned all user posts',
            error: null
        })
    } catch (error) {
        return res.status(403).json({
            success: false,
            data: null,
            msg: 'failed! to fetch all user posts',
            error: error
        })
    }
}

export default {
    update,
    getUserPosts
}