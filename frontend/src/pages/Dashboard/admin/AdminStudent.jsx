import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import axios from "../../../services/api";
import { toast } from "react-toastify";

const AdminStudentView = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/admin/students"); // Adjust API route
      setStudents(data.students);
    } catch (err) {
      console.error("Error fetching students:", err);
      toast.error(err.response?.data?.message || "Error loading students");
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = useMemo(() => {
    return students.filter(
      (student) =>
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.rollNumber.toString().includes(searchQuery)
    );
  }, [students, searchQuery]);

  return (
    <div className="bg-black p-6 rounded-lg shadow-lg text-white">
      {loading ? (
        <div className="flex justify-center items-center h-48">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <>
          {/* Search Input */}
          <div className="flex justify-end mb-4">
            <input
              type="text"
              className="bg-gray-900 text-white border border-purple-500 p-3 rounded-lg w-64 placeholder-gray-400"
              placeholder="Search by name or roll number"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Table */}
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
                <th className="py-3 px-4 text-left tracking-wide">Branch</th>
                <th className="py-3 px-4 text-left tracking-wide">Year</th>
                <th className="py-3 px-4 text-left tracking-wide">Semester</th>
                <th className="py-3 px-4 text-left tracking-wide">Division</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student, index) => (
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
                  <td className="py-4 px-4 text-white">{student.branch}</td>
                  <td className="py-4 px-4 text-white">{student.year}</td>
                  <td className="py-4 px-4 text-white">{student.semester}</td>
                  <td className="py-4 px-4 text-white">{student.division}</td>
                </motion.tr>
              ))}
            </tbody>
          </motion.table>
        </>
      )}
    </div>
  );
};

export default AdminStudentView;
