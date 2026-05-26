const mongoose = require("mongoose");
const connectDb = () => {
  mongoose
    .connect("mongodb://localhost:27017/Student_Data_Assignment1")
    .then(() => {
      console.log("Database Connected");
    })
    .catch((err) => {
      console.log("Database not connected");
    });
};
module.exports = { connectDb };
