const express = require("express");
const router = express.Router();
const {
  getStudents,
  getSubjects,
  getTeachers,
  assignTeacher,
  updateStudentStatus,
} = require("../controllers/classTeacherController");
const {
  authMiddleware,
  protect,
  authorize,
} = require("../middleware/authMiddleware");

router.use(authMiddleware, protect);

router.get("/subjects", getSubjects);
router.get("/teachers", getTeachers);
router.post("/assign-teacher", assignTeacher);
router.get("/students", getStudents);
router.patch("/students/status", updateStudentStatus);

module.exports = router;
