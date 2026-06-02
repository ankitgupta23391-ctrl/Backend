import mongoose from "mongoose";

const {Schema} = mongoose;

const studentSchema =new Schema({
  name:{type: String, trim:true, default:"student name"},
  age:{type:Number},
  gender:{ type: String},
  isBlock: {type: Boolean, default:false}
})

const StudentModel = mongoose.model("student", studentSchema);

export default StudentModel;