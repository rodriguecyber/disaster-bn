import mongoose from "mongoose";
import env from "./env";


// connecting to mongodb instance
const connect_db = async()=>{
    try {
        await  mongoose.connect(env.mongodb_uri)
        console.log('db connected')
    } catch (error) {
        console.log('error connecting db', error)
    }
}

export default connect_db