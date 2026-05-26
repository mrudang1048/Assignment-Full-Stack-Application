const express = require("express");
const {
  addStudent,
  deleteStudent,
  showAll,
  updateStudent,
} = require("../logic");

const router = express.Router();
router.get("/showAll", showAll);
router.post("/addStudent", addStudent);
router.post("/updateStudent/:id", updateStudent);
router.post("/deleteStudent/:id", deleteStudent);
module.exports = router;
