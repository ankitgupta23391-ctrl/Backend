import express from "express";
import dotenv from 'dotenv';
import app from "./src/app.js";
import connectDB from "./src/config/database.js";
dotenv.config({path: 'config.env'})

connectDB()

app.get('/', (req, res) => {
  res.send('Node app is live')
})

const port = process.env.PORT
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})