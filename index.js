import express from "express";
import { MongoClient } from 'mongodb';
import 'dotenv/config'



const app = express();
const PORT = 8000;

app.use(express.json());

const client = new MongoClient(process.env.MONGODB_URI);
export async function connectToMongoDB() {
    try {
        await client.connect();
        console.log("You successfully connected to MongoDB!");
        return client;
    } catch (err) {
        console.dir(err);
    }
}

connectToMongoDB();

app.get('/', (req, res) => {
    res.send('Hello World');
})


app.get('/test', (req, res) => {
    res.send({ message: 'Test API!' });
})




app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`);
});