const User = require("../models/User");
const sendApprovalEmail = require("../utils/sendEmail");
exports.getStudents = async (req, res) => {
  try {
    const { year, division, subjectName } = req.query;

    if (!year || !division || !subjectName) {
      return res.status(400).json({ message: "Missing required parameters" });
    }
    console.log("req2", req.query);
    // Find students matching the selected year and division
    const students = await User.find({
      year,
      division,
      "status.subjects.subjectStatusSchema": subjectName, // Ensure the subject exists in their status
    });
    console.log("stud", students);
    if (!students.length) {
      return res.status(404).json([]);
    }

    // Extract relevant data for the specific subject
    const formattedStudents = students.map((student) => {
      const subjectStatus = student.status.subjects.find(
        (sub) => sub.subjectStatusSchema === subjectName
      );

      return {
        rollNumber: student.rollNumber,
        name: student.name,
        mark: subjectStatus.marks,
        theoryStatus: subjectStatus?.theoryStatus || "N/A",
        assignmentStatus: subjectStatus?.practicalStatus || "N/A", // PracticalStatus assumed for assignments
      };
    });

    res.json(formattedStudents); // Directly returning the array
  } catch (error) {
    console.error("Error fetching students:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

exports.updateStudentStatus = async (req, res) => {
  try {
    const { studentId, subjects, action } = req.body;
    const subjectName = subjects[0];
    console.log(studentId, subjectName, action);

    if (!studentId || !subjectName || !action) {
      return res.status(400).json({ message: "Missing required parameters" });
    }

    // Validate action type
    if (!["approved", "rejected"].includes(action)) {
      return res.status(400).json({ message: "Invalid action type" });
    }

    // Find the student
    const student = await User.findOne({ name: studentId });
    console.log("student", student.status.subjectStatusSchema);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Find the subject in student's status
    const subjectIndex = student.status.subjects.findIndex(
      (sub) => sub.subjectStatusSchema === subjectName
    );
    console.log("index", subjectIndex);
    if (subjectIndex === -1) {
      return res
        .status(404)
        .json({ message: "Subject not found for this student" });
    }

    // Update both theoryStatus and assignmentStatus
    student.status.subjects[subjectIndex].theoryStatus = action;
    student.status.subjects[subjectIndex].practicalStatus = action;

    // Save the updated student document
    await student.save();
    if (action === "approved" || action === "rejected") {
      sendApprovalEmail(
        student.email,
        student.name,
        action,
        `${subjectName}${" "}Teacher`
      );
    }

    res.json({
      message: `Student ${student.name}'s ${subjectName} status updated to ${action}`,
    });
  } catch (error) {
    console.error("Error updating student status:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
