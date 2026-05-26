const mongoose = require("mongoose");
const studentSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  course: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
});
const studentModel = mongoose.model(
  "Assignment_01_Student_Data",
  studentSchema,
);
module.exports = studentModel;
