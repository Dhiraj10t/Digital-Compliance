import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "../../../services/api";
import { FaCheckCircle, FaUserPlus } from "react-icons/fa";

const HODTeacherView = () => {
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [assignments, setAssignments] = useState({});

  useEffect(() => {
    fetchClasses();
    fetchTeachers();
  }, [assignments]);

  const fetchClasses = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/hod/classes");
      setClasses(response.data || []);
    } catch (error) {
      console.error("Failed to fetch classes:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTeachers = async () => {
    try {
      const response = await axios.get("/hod/teachers");
      setTeachers(response.data || []);
    } catch (e) {
      console.log("Error fetching teachers:", e);
    }
  };

  const handleAssignTeacher = async (divisionId, year, teacherId, semester) => {
    if (!teacherId) return;
    setLoading(true);
    try {
      await axios.post("/hod/assign-teacher", {
        divisionId,
        year,
        teacherId,
        semester,
      });
      setAssignments((prev) => ({ ...prev, [divisionId]: teacherId }));
    } catch (error) {
      console.error("Failed to assign teacher:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto bg-gray-900 text-white min-h-screen">
      <h2 className="text-2xl font-semibold text-cyan-400 mb-6 text-center">
        Assign Class Teachers
      </h2>

      {loading ? (
        <div className="flex justify-center items-center h-40">
          <div className="animate-spin h-12 w-12 border-t-4 border-cyan-400 rounded-full"></div>
        </div>
      ) : classes.length > 0 ? (
        classes
          .sort((a, b) => a.year - b.year)
          .map((cls) => (
            <motion.div
              key={cls.year}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="overflow-x-auto bg-black p-6 shadow-lg rounded-lg mb-6"
            >
              <h3 className="text-2xl font-bold mb-4 text-white">
                Year {cls.year}
              </h3>

              {cls.divisions.length > 0 ? (
                <motion.table
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="min-w-full border border-cyan-700 rounded-lg overflow-hidden"
                >
                  <thead>
                    <tr className="bg-gray-900 text-cyan-300 font-semibold border-b border-cyan-600">
                      <th className="py-3 px-4 uppercase text-left tracking-wide">
                        Division
                      </th>
                      <th className="py-3 px-4 uppercase text-left tracking-wide">
                        Assigned Teacher
                      </th>
                      <th className="py-3 px-4 uppercase text-left tracking-wide">
                        Semester
                      </th>
                      <th className="py-3 px-4 uppercase text-center tracking-wide">
                        Assign Teacher
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {cls.divisions.map((division, index) => (
                      <motion.tr
                        key={division.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className={`border-t border-cyan-700 ${
                          index % 2 === 0 ? "bg-black" : "bg-gray-900"
                        } hover:bg-gray-800 transition`}
                      >
                        <td className="py-4 px-4 text-white">
                          {division.name}
                        </td>
                        <td className="py-4 px-4 flex items-center space-x-2 text-white">
                          {division.classTeacher ? (
                            <span className="text-green-400 flex items-center">
                              <FaCheckCircle className="mr-2" />{" "}
                              {division.classTeacher}
                            </span>
                          ) : (
                            <span className="text-yellow-400 flex items-center">
                              <FaUserPlus className="mr-2" /> Not Assigned
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-4 text-center">
                          <select
                            className="p-2 border border-cyan-400 bg-gray-900 text-cyan-300 rounded-md focus:ring-2 focus:ring-cyan-500"
                            id={`${division._id}`}
                          >
                            <option value="">Select Semester</option>
                            {[...Array(8)].map((_, i) => (
                              <option key={i + 1} value={i + 1}>
                                Semester {i + 1}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="py-4 px-4 text-center flex gap-2 justify-center">
                          <motion.select
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="p-2 border border-cyan-400 bg-gray-900 text-cyan-300 rounded-md focus:ring-2 focus:ring-cyan-500"
                            value={assignments[division.id] || ""}
                            onChange={(e) => {
                              const semester = document.getElementById(
                                `${division._id}`
                              ).value;
                              handleAssignTeacher(
                                division.name,
                                cls.year,
                                e.target.value,
                                semester
                              );
                            }}
                          >
                            <option value="">Select Teacher</option>
                            {teachers.map((teacher) => (
                              <option key={teacher.id} value={teacher.id}>
                                {teacher.name}
                              </option>
                            ))}
                          </motion.select>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </motion.table>
              ) : (
                <p className="text-gray-400 mt-4">No divisions available</p>
              )}
            </motion.div>
          ))
      ) : (
        <p className="text-gray-400 mt-4">No classes available</p>
      )}
    </div>
  );
};

export default HODTeacherView;
