import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import axios from "../../services/api";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaUsers, FaBookOpen } from "react-icons/fa";

const TeacherDashboard = () => {
  const { user } = useContext(AuthContext);
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  const years = [...new Set(user.subject.map((sub) => sub.year))];

  const divisions = [
    ...new Set(
      user.subject
        .filter((sub) => sub.year == selectedYear)
        .map((sub) => sub.division)
    ),
  ];
  const subjects = [
    ...new Set(
      user.subject
        .filter(
          (sub) => sub.year == selectedYear && sub.division == selectedDivision
        )
        .map((sub) => sub.name)
    ),
  ];

  const handleStatusUpdate = async (studentId, action) => {
    try {
      console.log("id", studentId);
      await axios.put(`/teacher/update-status`, {
        studentId,
        subjects,
        action,
      });
      fetchStudents();
    } catch (error) {
      console.error("Error updating student status:", error);
    }
  };

  const fetchStudents = async () => {
    if (!selectedYear || !selectedDivision || !selectedSubject) return;

    setStudents([]);
    setLoading(true);

    try {
      const response = await axios.get(
        `/teacher/students?year=${selectedYear}&division=${selectedDivision}&subjectName=${selectedSubject}`
      );
      setStudents(response.data);
      console.log("res", response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="teacher-dashboard p-6 bg-black text-white min-h-screen">
      <h2 className="text-3xl font-semibold mb-8 text-cyan-400 neon-glow text-center">
        Select Year, Division & Subject
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-6">
        {/* Year Dropdown */}
        <div className="flex flex-col text-white">
          <label className="mb-1 text-lg text-cyan-300 flex items-center gap-1">
            <FaCalendarAlt /> Year
          </label>
          <select
            className="p-2 bg-black border border-cyan-400 rounded shadow-md focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50"
            value={selectedYear}
            onChange={(e) => {
              setSelectedYear(e.target.value);
              setSelectedDivision("");
              setSelectedSubject("");
            }}
          >
            <option value="">Select Year</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Division Dropdown */}
        <div className="flex flex-col text-white">
          <label className="mb-1 text-lg text-cyan-300 flex items-center gap-1">
            <FaUsers /> Division
          </label>
          <select
            className="p-2 bg-black border border-cyan-400 rounded shadow-md focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50"
            value={selectedDivision}
            onChange={(e) => {
              setSelectedDivision(e.target.value);
              setSelectedSubject("");
            }}
            disabled={!selectedYear}
          >
            <option value="">Select Division</option>
            {divisions.map((division) => (
              <option key={division} value={division}>
                {division}
              </option>
            ))}
          </select>
        </div>

        {/* Subject Dropdown */}
        <div className="flex flex-col text-white">
          <label className="mb-1 text-lg text-cyan-300 flex items-center gap-1">
            <FaBookOpen /> Subject
          </label>
          <select
            className="p-2 bg-black border border-cyan-400 rounded shadow-md focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            disabled={!selectedDivision}
          >
            <option value="">Select Subject</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        {/* Fetch Button */}
        <div className="flex flex-col justify-end">
          <button
            className="px-4 py-2 bg-cyan-500 text-black font-bold rounded shadow-md hover:bg-cyan-600 transition-all disabled:bg-gray-600 disabled:cursor-not-allowed"
            onClick={fetchStudents}
            disabled={!selectedYear || !selectedDivision || !selectedSubject}
          >
            Fetch Students
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-cyan-400">Loading students...</p>
      ) : students.length > 0 ? (
        <motion.table
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="w-full border-collapse text-white border border-[#00eaff] rounded-lg overflow-hidden"
        >
          <thead>
            <tr className="bg-gray-900 text-[#00eaff] font-semibold border-b border-[#00eaff]">
              <th className="px-4 py-3 text-left tracking-wide border-[#00eaff]">
                Roll Number
              </th>
              <th className="px-4 py-3 text-left tracking-wide border-[#00eaff]">
                Name
              </th>
              <th className="px-4 py-3 text-left tracking-wide border-[#00eaff]">
                Marks
              </th>
              <th className="px-4 py-3 text-center tracking-wide border-[#00eaff]">
                Theory
              </th>
              <th className="px-4 py-3 text-center tracking-wide border-[#00eaff]">
                Practical
              </th>
              <th className="px-4 py-3 text-center tracking-wide border-[#00eaff]">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <motion.tr
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className={`border-t border-[#00eaff] ${
                  index % 2 === 0 ? "bg-black" : "bg-gray-900"
                } hover:bg-gray-800 hover:shadow-[0_0_15px_#00eaff] transition`}
              >
                <td className="px-4 py-4 text-white border-[#00eaff]">
                  {student.rollNumber}
                </td>
                <td className="px-4 py-4 text-white border-[#00eaff]">
                  {student.name}
                </td>
                <td className="px-4 py-4 text-white border-[#00eaff]">
                  {student.mark}
                </td>

                {/* Theory Status */}
                <td className="px-4 py-4 text-center border-[#00eaff]">
                  <span
                    className={`px-6 py-2 text-sm font-bold transition-all duration-300 bg-clip-text text-transparent ${
                      student.theoryStatus === "approved"
                        ? "bg-gradient-to-r from-green-400 to-green-600 shadow-green-500/80 hover:shadow-green-400/90"
                        : student.theoryStatus === "rejected"
                        ? "bg-gradient-to-r from-red-400 to-red-600 shadow-red-500/80 hover:shadow-red-400/90"
                        : "bg-gradient-to-r from-yellow-400 to-yellow-600 shadow-yellow-500/80 hover:shadow-yellow-400/90"
                    }`}
                  >
                    {student.theoryStatus}
                  </span>
                </td>

                {/* Practical Status */}
                <td className="px-4 py-4 text-center border-[#00eaff]">
                  <span
                    className={`px-6 py-2 text-sm font-bold transition-all duration-300 bg-clip-text text-transparent ${
                      student.assignmentStatus === "approved"
                        ? "bg-gradient-to-r from-green-400 to-green-600 shadow-green-500/80 hover:shadow-green-400/90"
                        : student.assignmentStatus === "rejected"
                        ? "bg-gradient-to-r from-red-400 to-red-600 shadow-red-500/80 hover:shadow-red-400/90"
                        : "bg-gradient-to-r from-yellow-400 to-yellow-600 shadow-yellow-500/80 hover:shadow-yellow-400/90"
                    }`}
                  >
                    {student.assignmentStatus}
                  </span>
                </td>

                {/* Action Buttons */}
                <td className="px-4 py-4 text-center flex gap-2 justify-center border-[#00eaff]">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-[#00eaff] text-black text-sm font-medium rounded-md border border-[#00eaff] hover:bg-[#0099cc] transition"
                    onClick={() => handleStatusUpdate(student.name, "approved")}
                  >
                    Approve
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-gray-700 text-white text-sm font-medium rounded-md border border-gray-600 hover:bg-gray-600 transition"
                    onClick={() => handleStatusUpdate(student.name, "rejected")}
                  >
                    Reject
                  </motion.button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </motion.table>
      ) : (
        <p className="text-cyan-400">No students found.</p>
      )}
    </div>
  );
};

export default TeacherDashboard;
