import { PostRepository, UserRepository }  from '../repository/index.js'

const postRepository = new PostRepository()
class UserService {
    userRepository:any
    postRepository:any
    constructor(){
        this.userRepository = new UserRepository()
        this.postRepository = new PostRepository()
    }

    async createUser(data){
        try {
            const res = await this.userRepository.create(data)
            return res
        } catch (error) {
            console.log('error in signup')
            throw error
        }
    }
    // async getById(id){
    //     try {
    //         const res = await this.repository.findById(id)
    //         return res
    //     } catch (error) {
    //         console.log('error in user-service');
    //         throw error
    //     }
    // }
    async getUser(data){
        try {
            const res = await this.userRepository.read(data)
            return res
        } catch (error) {
            console.log('error in user-service');
            throw error
        }
    }
    async updateUser(id,data){
        try {
            const res = await this.userRepository.findAndUpdate(id,data)
            return res
        } catch (error) {
            console.log('error in user-service');
            throw error
        }
    }
    async  getPosts(id) {
        try {
            const res = await this.postRepository.getPostsById(id);
            return res
        } catch (error) {
            console.log('error in user-service');
            throw error
        }
    }
}

export default UserService