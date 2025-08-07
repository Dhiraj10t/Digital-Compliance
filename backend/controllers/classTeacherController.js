const User = require("../models/User");
const Teacher = require("../models/Teacher");
const ComplianceForm = require("../models/ComplianceForm");

const sendApprovalEmail = require("../utils/sendEmail"); // Import your email utility

exports.updateStudentStatus = async (req, res) => {
  try {
    const { name, status } = req.body;

    if (!name || !status) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Find the student by name
    const student = await User.findOne({ name, role: "student" });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Update status
    student.status.classTeacherStatus = status;
    await student.save();

    // ✅ Send email if status is Approved
    console.log(status);
    // ✅ Send email if status is Approved or Rejected
    if (status === "approved" || status === "rejected") {
      sendApprovalEmail(student.email, student.name, status, "Class Teacher");
    }

    res.status(200).json({ message: `Student updated to ${status}` });
  } catch (error) {
    console.error("Error updating student status:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get all subjects
exports.getSubjects = async (req, res) => {
  console.log("req", req.body);
  try {
    console.log("sub");

    const compliance = await ComplianceForm.find({
      year: req.user.year,
      branch: req.user.branch,
      semester: req.user.semester,
    });
    console.log("compliance", compliance);
    const subjects = compliance.flatMap((c) => c.subjects);
    res.json({ subjects });
    console.log("sub-pass", subjects);
  } catch (err) {
    res.status(500).json({ error: "Error fetching subjects" });
  }
};

// Get all teachers
exports.getTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find();
    res.json({ teachers });
  } catch (err) {
    res.status(500).json({ error: "Error fetching teachers" });
  }
};

exports.assignTeacher = async (req, res) => {
  const {
    subjectName,
    teacherId,
    role,
    division,
    semester,
    previousTeacherId,
  } = req.body;

  try {
    console.log("teacherId", teacherId);
    // Find the new teacher
    const newTeacher = await Teacher.findById(teacherId);
    console.log("newTeacher", newTeacher);
    if (!newTeacher) {
      return res.status(404).json({ error: "New teacher not found" });
    }

    // ✅ Remove the subject from the previous teacher's subject array
    if (previousTeacherId && previousTeacherId !== teacherId) {
      console.log("Removing subject from previous teacher:", previousTeacherId);
      await Teacher.findByIdAndUpdate(
        previousTeacherId,
        { $pull: { subject: { name: subjectName } } }, // Removes the entire object
        { new: true }
      );
    }

    // ✅ Check if the subject is already assigned to the new teacher
    const alreadyAssigned = newTeacher.subject.some(
      (s) => s.name === subjectName && s.role === role
    );

    if (!alreadyAssigned) {
      newTeacher.subject.push({
        name: subjectName,
        role,
        branch: newTeacher.branch,
        year: newTeacher.year,
        semester: semester,
        division: division,
      });
      await newTeacher.save();
    }

    res.json({
      message: "Teacher assigned successfully",
      teacher: newTeacher,
    });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: "Error assigning teacher" });
  }
};

// Fetch all students assigned to the class teacher
exports.getStudents = async (req, res) => {
  try {
    console.log("get", req.user);

    const students = await User.find({
      branch: req.user.branch,
      year: req.user.year,
      division: req.user.division,
      semester: req.user.semester,
    });
    res.status(200).json({ students });
    console.log("stu-pass");
  } catch (error) {
    console.error("Error fetching students:", error);
    res.status(500).json({ message: "Error fetching students" });
  }
};
