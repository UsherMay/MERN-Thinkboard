import express from 'express';
// const express = require('express');

const app = express();

app.get("/api/notes", (req, res) => {
    // send the notes
    res.status(200).send("you got 5 notes");
})

app.post("/api/notes", (req, res) => {
    // send the notes
    res.status(201).send("your node has been created successfully");
})

app.listen(5001, ()=> {
    console.log('Server started on port 5001')
});