import User from "../models/user.js";
import BaseRepository from "./base-repository.js";


class UserRepository extends BaseRepository {
    constructor(){
        super(User)
    }
    async findById(id){
        try {
            const result = await this.model.findById(id) 
            return result
        } catch (error) {
            console.log('error in user repository');
            throw error
        }
    }
    async findAndUpdate(id,data){
        try {
            const result = await this.update(id,data);
            return result
        
        } catch (error) {
            console.log('error in user repository');
            throw error
        }
    }
}

export default UserRepository