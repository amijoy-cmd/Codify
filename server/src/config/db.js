import mongoose from 'mongoose'

const conn_db = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing. Add it to server/.env before starting the backend.");
        }

        await mongoose.connect(process.env.MONGO_URI)
        console.log("database connected.")
    } catch (error) {
        console.log("error: ", error)
        throw error;
    }
} 

export default conn_db;
