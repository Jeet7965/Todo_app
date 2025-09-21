import express from 'express'
import { collectionName, connection } from './configdb.js'
import { ObjectId } from 'mongodb';

import cors from 'cors'

const app = express();

app.use(cors())

app.use(express.json());

app.post("/add-task", async (req, resp) => {

    const db = await connection();
    const collection = await db.collection(collectionName);

    const result = await collection.insertOne(req.body)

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

app.get("/task", async (req, resp) => {

    const db = await connection();
    const collection = await db.collection(collectionName);

    const result = await collection.find().toArray()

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

app.get("/task-found/:id", async (req, resp) => {
    const id = req.params.id

    const db = await connection();
    const collection = await db.collection(collectionName);

    const result = await collection.findOne({ _id: new ObjectId(id) })

    console.log(result)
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


app.put("/task-update", async (req, resp) => {

    const db = await connection();
    const collection = await db.collection(collectionName);


    const { _id, ...fields } = req.body;
   

    console.log(fields);


    const result = await collection.updateOne(
        { _id: new ObjectId(_id) },  // Query: matching the task by _id
       
                     // Update: setting the fields to the new values
   
        { $set: fields }

    );




    console.log(result);
    if (result) {
        resp.json({ success: true, message: "Task updated successfully" });
    } else {
        resp.json({
            success: false,
            message: "No task updated (maybe ID not found or data same)",
        });
    }
});




app.delete("/task-delete/:id", async (req, resp) => {
    const id = req.params.id

    const db = await connection();
    const collection = await db.collection(collectionName);

    const result = await collection.deleteOne({ _id: new ObjectId(id) })

    console.log(result)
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

app.delete("/task-deletemultiple/", async (req, resp) => {


    const db = await connection();

    const Ids = req.body;
    const deleteTask = Ids.map((item) => new ObjectId(item))

    console.log(Ids)

    const collection = await db.collection(collectionName);

    const result = await collection.deleteMany({ _id: { $in: deleteTask } })

    console.log(result)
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


app.listen(3200)