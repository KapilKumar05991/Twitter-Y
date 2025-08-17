import type { Request, Response } from "express"
import UserService from "../services/user-service.js"
import jwt from 'jsonwebtoken'

const userService = new UserService()

const signup = async (req: Request, res: Response) => {
    try {
        const { username, password, email } = req.body
        const existUser = await userService.getUser({
            $or: [
                { username: username },
                { email: email }
            ]
        })

        if (existUser) {
            return res.status(400).json({
                success: false,
                data: null,
                msg: 'user already exists',
                error: null
            })
        }

        let newUser = await userService.createUser({ fullName: username, username, password, email })
        const payload = { id: newUser.id }
        //@ts-ignore
        const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: '6h' });
        res.cookie('jwt', token)

        newUser = {
            username: newUser.username,
            fullName: newUser.fullName,
            email: newUser.email,
            imageUrl: newUser.imageUrl,
            location: newUser.location,
            bio: newUser.bio,
            id: newUser.id,
            followers:newUser.followers,
            following:newUser.following,
            createdAt: newUser.createdAt
        }
        return res.status(200).json({
            success: true,
            data: newUser,
            msg: 'user have signed up!',
            error: null
        })
    } catch (error) {
        return res.status(403).json({
            success: false,
            data: null,
            msg: 'user signup failed',
            error: error
        })
    }
}

const login = async (req: Request, res: Response) => {
    try {
        const { username, email, password } = req.body
        let user = await userService.getUser({
            $or: [
                { username: username },
                { email: email }
            ]
        })

        if (!user) return res.status(404).json({
            success: false,
            data: null,
            msg: 'user not found',
            error: null
        })


        const isMatch = await user.comparePassword(password)

        if (!isMatch) return res.status(400).json({
            success: false,
            data: null,
            msg: "incorrect password",
            error: null
        });

        const payload = { id: user.id }
        //@ts-ignore
        const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: '6h' });

        user = {
            username: user.username,
            fullName: user.fullName,
            email: user.email,
            imageUrl: user.imageUrl,
            location: user.location,
            bio: user.bio,
            id: user.id,
            followers:user.followers,
            following:user.following,
            createdAt: user.createdAt
        }

        res.cookie('jwt', token)
        return res.status(200).json({
            success: true,
            data: user,
            msg: "user have logged in!",
            error: null
        });


    } catch (error) {
        return res.status(403).json({
            success: false,
            data: null,
            msg: 'user login failed',
            error: error
        })
    }
}

const me = async (req: Request, res: Response) => {
    return res.json({
        success: true,
        msg: 'Welcome!',
        data: req.user,
        error: null
    });
}

const logout = async (req: Request, res: Response) => {
    res.cookie('jwt',null)
    return res.json({
        success: true,
        msg: 'you have been log out try again login',
        data: null,
        error: null
    });
}

export default {
    signup,
    login,
    me,
    logout
}