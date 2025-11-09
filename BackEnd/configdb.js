import { MongoClient } from "mongodb";

const url = "mongodb+srv://chauhankishan9129:Kishan65@cluster0.5mjo6wj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
// const url='mongodb://localhost:27017'
const database = "Mern-project"
export const collectionName = "todo"
const client = new MongoClient(url)

export const connection = async () => {

    try {
        const connect = await client.connect();
        console.log(" Database connected successfully!");
        return connect.db(database);
    } catch (err) {
        console.error("MongoDB connection failed:", err.message);
        throw err;
    }
}

