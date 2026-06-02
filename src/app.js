import express from "express"
import cors from 'cors'
import morgan from "morgan";
import adminRouter from "./routes/admin.route.js";
const app=express();


app.use(cors({origin:true, Credential:true}))
app.use(express.json());
app.use(express.urlencoded({ extended:true}))
app.use(morgan("dev"))


app.get('/api/test', (req, res)=>{
  res.send('Hello I am backend and i am live now')
})


app.use('/api/admin', adminRouter)
export default app;