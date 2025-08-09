import express from 'express';
// const express = require('express');
import notesRoutes from "./routes/notesRoutes.js";
import {connectDB} from "./config/db.js";
import dotenv from 'dotenv';
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;



//middleware
app.use(express.json()); // this will parse the body
app.use(cors({
    origin: "http://localhost:5173",
}));
app.use(rateLimiter);


// app.use(express.urlencoded({ extended: true }));

// custom middleware exemple
// app.use((req,res,next)=>{
//     console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//     next();
// })

app.use("/api/notes", notesRoutes);
// app.get("/api/notes", (req, res) => {
//     // send the notes
//     res.status(200).send("you got 5 notes");
// })
//
// app.post("/api/notes", (req, res) => {
//     // create the notes
//     res.status(201).json({message:"your node has been created successfully"});
// })
//
// app.put("/api/notes/:id", (req, res) => {
//     // create the notes
//     res.status(200).json({message:"your node has been updated successfully"});
// })
//
// app.delete("/api/notes/:id", (req, res) => {
//     // create the notes
//     res.status(200).json({message:"your node has been deleted successfully"});
// })
await connectDB().then(()=>{
    app.listen(5001, ()=> {
        console.log(`Server started on port: ${PORT}`);
    });
});

