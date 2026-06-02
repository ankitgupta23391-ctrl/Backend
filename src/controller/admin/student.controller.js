import StudentModel from "../../models/student.model.js";

// .Add Student
export const addStudent = async (req, res) => {
  try {
    const { name, age, gender } = req.body;

    const newStudent = await StudentModel.create({
      name,
      age,    
      gender,
    });

    if (!newStudent) {
      res.status(400).json({ success: false, message: "Student Not Found" });
    }

    res.status(200).json({
      success: true,
      message: "Student added successfully",
      newStudent,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error in add student",
    });
  }
};      

// show all Student
export const allStudent = async (req, res) => {
  try {
    const studentData = await StudentModel.find();

    if (!studentData) {
      res.status(400).json({
        success: false,
        message: "No students found",
      });
    }

    res.status(200).json({
      success: true,
      message: "All students fetched successfully",
      studentData,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error in fetching all students",
    });
  }
};

// delete student

export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const deleteStudent = await StudentModel.findOneAndDelete({ _id: id });

    if (!deleteStudent) {
      res.status(400).json({
        success: false,
        message: "No students found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Students deleted successfully",
      deleteStudent,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error in delete students",
    });
  }
};

// Fetch Data

export const fetchstudent = async (req, res) => {
  try {
    const { id } = req.params;

    const fetchdata = await StudentModel.findById(id);

    if (!fetchdata) {
      res.status(400).json({
        status: false,
        message: "Student Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student fetch Successfully",
      fetchdata,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Student Api Error",
    });
  }
};

// update student

export const updatestudent = async (req, res) => {
  try {
    const { id } = req.params;
    const {name,age,gender}=req.body;

    const editdata = await StudentModel.findByIdAndUpdate({_id:id},{name,age,gender},{new:true});

    if (!editdata) {
      res.status(400).json({
        status: false,
        message: "Student Not Upadate",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student Upadated Successfully",
      editdata,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Student Api Error",
    });
  }
};
