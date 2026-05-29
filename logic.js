const studentModel = require("./model/student");
const mainPage = (req, res) => {
  return res.render("homePage", {
    success: false,
  });
};

const addStudent = async (req, res) => {
  let student = req.body;
  const data = new studentModel(student);
  const result = await data
    .save()
    .then(() => {
      // res.send("Student Added");
      window.onload = () => {
        showPopup();
      };
    })
    .catch((err) => {
      console.log(err);
    });
  console.log(result);
};
const showAll = async (req, res) => {
  const data = await studentModel.find();
  console.log(data);
  // res.json(data);
  res.render("aboutpage", { data });
};
const updateStudent = async (req, res) => {
  const result = await studentModel.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(result);
};
const deleteStudent = async (req, res) => {
  const data = await studentModel.findByIdAndDelete(req.params.id);
  res.json(data);
};
const testing = (req, res) => {
  return res.end("<h1>Shravan</h1>");
};
module.exports = {
  showAll,
  addStudent,
  deleteStudent,
  updateStudent,
  testing,
  mainPage,
};
