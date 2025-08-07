const express = require("express");
const router = express.Router();
const {
  getStudents,
  updateStudentStatus,
} = require("../controllers/teacherController");

const { authMiddleware } = require("../middleware/authMiddleware");

router.use(authMiddleware);
// Fetch students
router.get("/students", getStudents);

// Update student status (approve/reject both)
router.put("/update-status", updateStudentStatus);

module.exports = router;
