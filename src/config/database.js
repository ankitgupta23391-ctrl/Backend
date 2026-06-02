import dotenv from 'dotenv';
dotenv.config({path: 'config.env'})
import mongoose from "mongoose";

const connectDB =()=>{
  try {
    const conn = mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully")
  } catch (error) {
    console.log("Error in Connecting Database", error)
    
  }
  
}

export default connectDB;