import express from 'express'
import { addStudent, allStudent, deleteStudent, fetchstudent, updatestudent } from '../controller/admin/student.controller.js'

const adminRouter = express.Router()

adminRouter.get("/test", (req , res)=>{
  res.status(200).json({messasge:"Working..............."})
})

adminRouter.post('/add/student', addStudent)
adminRouter.get('/all/student', allStudent)
adminRouter.delete("/delete/student/:id", deleteStudent)
adminRouter.get("/fetch/student/:id", fetchstudent)
adminRouter.patch("/update/student/:id",updatestudent)





export default adminRouter;