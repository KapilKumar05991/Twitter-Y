import Hashtag from "../models/hashtag.js";
import BaseRepository from "./base-repository.js";


class HashtagRepository extends BaseRepository {
    constructor() {
        super(Hashtag)
    }
}

export default HashtagRepository