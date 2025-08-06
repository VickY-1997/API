import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.mongo_url)
        console.log(`Mongodb Connected : ${connect.connection.host}`)
        console.log(`✅ Using database: ${connect.connection.name}`);
    } catch (error) {
        console.log(`Error in connect database`)
        process.exit(1)
    }
}

export default connectDB