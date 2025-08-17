
class BaseRepository {
    model:any
    constructor(model:any){
        this.model = model
    }

    async create(data:any){
        try {
            const result = await this.model.create(data)
            return result
        } catch (error) {
            console.log('error in base repository')
            throw error
        }
    }
    async read(data) {
        try {
            const result = await this.model.findOne(data)
            return result
        } catch (error) {
            console.log('error in base repository')
            throw error
        }
    }

    async update(id,data) {
        try {
            const result = await this.model.findByIdAndUpdate(id,data,{new:true})
            return result
        } catch (error) {
            console.log('error in base repository')
            throw error
        }
    }

    async delete(id){
        try {
            const result = await this.model.findByIdAndDelete(id)
            return result
        } catch (error) {
            console.log('error in base repository')
            throw error
        }
    }

}

export default BaseRepository