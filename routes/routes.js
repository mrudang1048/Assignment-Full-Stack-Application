const express = require("express");
const {
  addStudent,
  deleteStudent,
  showAll,
  updateStudent,
  testing,
  mainPage,
} = require("../logic");

const router = express.Router();

router.get("/", mainPage);
router.get("/test", testing);
router.get("/showAll", showAll);
router.post("/addStudent", addStudent);
router.patch("/updateStudent/:id", updateStudent);
router.delete("/deleteStudent/:id", deleteStudent);
module.exports = router;
