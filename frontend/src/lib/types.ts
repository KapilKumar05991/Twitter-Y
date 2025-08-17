export type User = {
    _id : string
    fullName: string
    imageUrl: string
    username: string
    email: string
    bio: string

    followers: Array<any>
    following: Array<any>
    location:string
    createdAt: string
}

export type Post = {
    _id : string
    user : User | null 
    content : string
    media : Array<any>
    hashtags : Array<any>
    likes : Array<any>
    comments : Array<any>
    createdAt: string
}