const express = require('express');
const { MongoClient, ServerApiVersion } = require('mongodb');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

// user: SimpleDBUser
// pass: deHeb8HhWtrInmy3

const uri = "mongodb+srv://SimpleDBUser:deHeb8HhWtrInmy3@cluster0.8z1vnf2.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
    try {
        await client.connect();

        const database = client.db('usersdb');
        const userscollection = database.collection('users')


        app.post('/users', (req, res)=>{
            console.log('data in the server', req.body)
        })


        await client.db("admin").command({ping: 1});
        console.log("Pinged your deployment. You have successfully connected to MongoDB!")
    } finally {
        //await client.close();
    }
}
run().catch(console.dir)

app.get('/', (req, res) =>{
    res.send('Simple CRUD Server running!')
});

app.listen(port, ()=>{
    console.log('Simple CRUD Server running on '+port)
});