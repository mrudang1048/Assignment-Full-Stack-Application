const studentModel = require("./model/student");

const addStudent = async (req, res) => {
  let student = req.body;
  const data = new studentModel(student);
  const result = await data
    .save()
    .then(() => {
      res.send("Student Added");
    })
    .catch((err) => {
      console.log(err);
    });
  console.log(result);
};
const showAll = async (req, res) => {
  const data = await studentModel.find();
  console.log(data);
  res.json(data);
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
module.exports = { showAll, addStudent, deleteStudent, updateStudent };
