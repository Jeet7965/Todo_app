import express from 'express'
import { collectionName, connection } from './configdb.js'
import { ObjectId } from 'mongodb';
import jwt, { decode } from 'jsonwebtoken';
import cookieParser from 'cookie-parser';

import cors from 'cors'

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}));






function verifyJWTToken(req,resp,next){

//  console.log("verifyJWTToken:",req.cookies['token'])

 const token = req.cookies['token'];
 jwt.verify(token,'Google',(error,decode)=>{
    if (error) {
        resp.send({
            message:"invaildin  token",
            success:false
        })
        
    }
    req.user=decode;
    next()
    // console.log(decode);
 })

}



app.post('/sinup', async (req, resp) => {
    const userData = req.body;
    if (userData.email && userData.password) {
        const db = await connection();
        const collection = await db.collection("todouser");

         const existing = await collection.findOne({ email: userData.email });
        if (existing) {
            return resp.json({ message: "User already exists", success: false });
       
        }
        const result = await collection.insertOne(userData)

        if (result) {
            jwt.sign({ id: result._id, email: result.email }, 'Google', { expiresIn: '5d' }, (err, token) => {
                resp.json({
                    message: "Singup Done",
                    success: true,
                    token
                })
                // console.log(token)
            })
        }
        else {

            resp.json({
                message: "Singup not Done",
                success: false,

            })
        }
    }
})
app.post('/login', async (req, resp) => {

    const userData = req.body;
    
    if (userData.email && userData.password) {
        const db = await connection();
        const collection = await db.collection("todouser");
        const result = await collection.findOne({ email: userData.email, password: userData.password })
        if (result) {
            jwt.sign({ id: result._id, email: result.email }, 'Google', { expiresIn: '5d' }, (err, token) => {
                resp.json({
                    message: "Login Done",
                    success: true,
                    token
                })
                // console.log(token)
            })

        }
        else {

            resp.json({
                message: "User not Found ",
                success: false,

            })
        }
    }
    else {

        resp.json({
            message: "Login not Done",
            success: false,

        })
    }


})





app.get("/task",verifyJWTToken, async (req, resp) => {

    const db = await connection();

    // console.log("Cookies Test:",req.cookies['token'])

    const collection = await db.collection(collectionName);

    const result = await collection.find({ userId: req.user.id }).toArray()

    if (result) {
        resp.send({
            message: " task list  fetched",
            success: true,
            result

        })

    }
    else {
        resp.send({
            message: "error try after some time",
            success: false,
            result
        })
    }
})


app.post("/add-task", verifyJWTToken , async (req, resp) => {

    const db = await connection();
    const collection = await db.collection(collectionName);
    const task =
    {
        ...req.body,
         userId: req.user.id 
    }
    const result = await collection.insertOne(task)

    if (result) {
        resp.json({
            message: "New task Added",
            success: true,
            result
        })
    }
    else {
        resp.json({
            message: " Task Not Added",
            success: false,
            result
        })
    }
})



app.get("/task-found/:id", verifyJWTToken, async (req, resp) => {
    const id = req.params.id

    const db = await connection();
    const collection = await db.collection(collectionName);

    const result = await collection.findOne({ _id: new ObjectId(id) ,userId: req.user.id })

    // console.log(result)
    if (result) {
        resp.json({
            message: "Task fetched successfully",
            success: true,
            result
        });
    } else {
        resp.json({
            message: "Task not found",
            success: false
        });
    }
})


app.put("/task-update", verifyJWTToken, async (req, resp) => {

    const db = await connection();
    const collection = await db.collection(collectionName);


    const { _id, ...fields } = req.body;


    // console.log(fields);


    const result = await collection.updateOne(
        { _id: new ObjectId(_id),userId: req.user.id  },  // Query: matching the task by _id

        // Update: setting the fields to the new values
           
        { $set: fields }

    );
    // console.log(result);
    if (result) {
        resp.json({ success: true, message: "Task updated successfully" });
    } else {
        resp.json({
            success: false,
            message: "No task updated (maybe ID not found or data same)",
        });
    }
});




app.delete("/task-delete/:id", verifyJWTToken , async (req, resp) => {
    const id = req.params.id

    const db = await connection();
    const collection = await db.collection(collectionName);

    const result = await collection.deleteOne({ _id: new ObjectId(id),userId: req.user.id  })

    // console.log(result)
    if (result) {
        resp.json({
            message: "Task deleted successfully",
            success: true
        });
    } else {
        resp.json({
            message: "Task not found",
            success: false
        });
    }


})

app.delete("/task-deletemultiple/", verifyJWTToken,  async (req, resp) => {


    const db = await connection();

    const Ids = req.body;
    const deleteTask = Ids.map((item) => new ObjectId(item))

    // console.log(Ids)

    const collection = await db.collection(collectionName);

    const result = await collection.deleteMany({ _id: { $in: deleteTask } ,userId: req.user.id })

    // console.log(result)
    if (result) {
        resp.send({
            message: "Task  deleted successfully",
            success: true
        });
    } else {
        resp.send({
            message: "Task not found",
            success: false
        });
    }


})





app.get("/", (req, resp) => {
    resp.json({
        message: "basic Api",
        success: true
    })
})


app.listen(3200, () => {
    console.log("Server is running on http://localhost:3200");
});