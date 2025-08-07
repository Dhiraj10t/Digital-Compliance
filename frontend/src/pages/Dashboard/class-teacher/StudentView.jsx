import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import axios from "../../../services/api";
import { useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";

const StudentView = () => {
  const { user } = useContext(AuthContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [students, setStudents] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("rollNumber");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get("/class-teacher/students");
        setStudents(data.students);
        console.log("stud", data.student);
      } catch (err) {
        console.error("Error fetching students:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleStatusChange = async (studentName, newStatus) => {
    try {
      await axios.patch(`/class-teacher/students/status`, {
        name: studentName,
        status: newStatus,
      });

      setStudents((prevStudents) =>
        prevStudents.map((student) =>
          student.name === studentName
            ? {
                ...student,
                status: { ...student.status, classTeacherStatus: newStatus },
              }
            : student
        )
      );
    } catch (err) {
      console.error(`Error updating status:`, err);
    }
  };

  const filteredAndSortedStudents = useMemo(() => {
    return students
      .filter(
        (student) =>
          student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          student.rollNumber.toString().includes(searchQuery)
      )
      .filter(
        (student) => statusFilter === "all" || student.status === statusFilter
      )
      .sort((a, b) => {
        return sortBy === "rollNumber"
          ? a.rollNumber - b.rollNumber
          : a.name.localeCompare(b.name);
      });
  }, [students, searchQuery, statusFilter, sortBy]);

  return (
    <div className="bg-black p-6 rounded-lg shadow-lg text-white">
      {loading ? (
        <div className="flex justify-center items-center h-48">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <>
          {/* Filters */}
          <div className="flex flex-wrap gap-4 justify-between items-center mb-4">
            <input
              type="text"
              className="bg-gray-900 text-white border border-purple-500 p-3 rounded-lg w-64 placeholder-gray-400"
              placeholder="Search by name or roll number"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              className="bg-gray-900 text-white border border-purple-500 p-3 rounded-lg"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
            <select
              className="bg-gray-900 text-white border border-purple-500 p-3 rounded-lg"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="rollNumber">Sort by Roll Number</option>
              <option value="name">Sort by Name</option>
            </select>
          </div>

          {/* Table with Animation */}
          <motion.table
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="min-w-full border border-purple-500 rounded-lg overflow-hidden"
          >
            <thead>
              <tr className="bg-gray-900 text-purple-500 font-semibold border-b border-purple-500">
                <th className="py-3 px-4 text-left tracking-wide">Roll No</th>
                <th className="py-3 px-4 text-left tracking-wide">Name</th>
                <th className="py-3 px-4 text-center tracking-wide">Status</th>
                <th className="py-3 px-4 text-center tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedStudents.map((student, index) => (
                <motion.tr
                  key={student._id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className={`border-t border-purple-500 ${
                    index % 2 === 0 ? "bg-black" : "bg-gray-900"
                  } hover:bg-gray-800 hover:shadow-[0_0_15px_#a855f7] transition`}
                >
                  <td className="py-4 px-4 text-white">{student.rollNumber}</td>
                  <td className="py-4 px-4 text-white">{student.name}</td>

                  <td className="py-4 px-4 text-center">
                    <span
                      className={`px-6 py-2 text-sm font-bold transition-all duration-300 bg-clip-text text-transparent ${
                        student.status?.classTeacherStatus === "approved"
                          ? "bg-gradient-to-r from-green-400 to-green-600 shadow-green-500/80 hover:shadow-green-400/90"
                          : student.status?.classTeacherStatus === "rejected"
                          ? "bg-gradient-to-r from-red-400 to-red-600 shadow-red-500/80 hover:shadow-red-400/90"
                          : "bg-gradient-to-r from-yellow-400 to-yellow-600 shadow-yellow-500/80 hover:shadow-yellow-400/90"
                      }`}
                    >
                      {student.status?.classTeacherStatus}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-center flex gap-2 justify-center">
                    {
                      <>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 bg-green-500 text-white text-sm font-medium rounded-md border border-green-500 hover:bg-green-600 transition"
                          onClick={() =>
                            handleStatusChange(student.name, "approved")
                          }
                        >
                          Approve
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-md border border-red-500 hover:bg-red-600 transition"
                          onClick={() =>
                            handleStatusChange(student.name, "rejected")
                          }
                        >
                          Reject
                        </motion.button>
                      </>
                    }
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </motion.table>
        </>
      )}
    </div>
  );
};

export default StudentView;
