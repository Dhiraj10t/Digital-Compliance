const express = require("express");
const router = express.Router();
const {
  getStudents,
  getAllTeachers,
  assignTeacher,
  getAllClasses,
  updateStudentStatus,
} = require("../controllers/hodController");
const { protect, authorize } = require("../middleware/authMiddleware"); // Import the middlewares

router.use(protect, authorize("hod"));
// Protect the route and only allow HOD to access it

router.get("/students", getStudents);
router.get("/classes", getAllClasses);
router.get("/teachers", getAllTeachers);
router.post("/assign-teacher", assignTeacher);
router.patch("/students/status", updateStudentStatus);

module.exports = router;
