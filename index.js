const express = require("express")
const app = express()
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
require("dotenv").config(); 
const PORT = 3000;

app.use(express.json())
app.use(cors())
console.log(process.env.THIS_USER)
const uri = `mongodb+srv://${process.env.THIS_USER}:${process.env.THIS_PASSWORD}@ae.lom2zra.mongodb.net/?appName=aE`;

const client = new MongoClient(uri,  {
        serverApi: {
            version: ServerApiVersion.v1,
            strict: true,
            deprecationErrors: true,
        }
    }
);

async function run(){


   try{

     await client.connect()
     await client.db("products").command({ping:1})
     console.log("Pinged your deployment. You successfully connected to MongoDB!");
    
     app.listen(PORT ,()=>{
        
        console.log(` Express Server is running on http://localhost:${PORT}`);

     })

   }catch(error){
    console.log(error)
   }

    
}



app.get("/products", async(req,res)=>{

  const db = client.db("smartdb")
  const collection = db.collection("products")

  const result = await collection.find().toArray()
    res.send(result)

})
app.get("/products/detail/:id", async(req,res)=>{
 const {id} = req.params
  const db = client.db("smartdb")
  const collection = db.collection("products")

  const result = await collection.findOne({_id:new ObjectId(id)})
    res.send(result)

})

app.post("/products", async(req,res)=>{

  const db = client.db("smartdb")
  const collection = db.collection("products")
  
  const products = req.body
  const result = await collection.insertOne(products)
    res.send(result)

})
app.get("/products-latest", async(req,res)=>{

  const db = client.db("smartdb")
  const collection = db.collection("products")
  
  const query = await collection.find().sort({price_min:1}).limit(6).toArray()
  
    res.send(query)

})
app.post("/users", async(req,res)=>{

  const db = client.db("smartdb")
  const collection = db.collection("users")
  
  const users = req.body
 
   const existingUser = await collection.findOne({email:users.email})
   if(existingUser){
    res.send({acknowledge :false, message:"User already exits"})
   }

  const result = await collection.insertOne(users)
    res.send(result)

})



run().catch(console.dir);