import { useEffect, useState } from "react";
import axios from "../../services/api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";

const StudentDashboard = () => {
  const [subjects, setSubjects] = useState([]);
  const [classTeacher, setClassTeacher] = useState("");
  const [hod, setHod] = useState("");
  const [marks, setMarks] = useState({});
  const [submittedMarks, setSubmittedMarks] = useState({});
  const [loading, setLoading] = useState(true);
  const [editModes, setEditModes] = useState({});

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const { data } = await axios.get("/student/subjects");
        setSubjects(data.status.subjects);
        setClassTeacher(data.status.classTeacherStatus);
        setHod(data.status.hodStatus);

        const initialEditModes = {};
        data.subjects.forEach((subject) => {
          initialEditModes[subject.subjectStatusSchema] =
            !submittedMarks[subject.subjectStatusSchema];
        });
        setEditModes(initialEditModes);
      } catch (err) {
        console.error("Error fetching subjects:", err);
        toast.error("Error loading subjects");
      }
      setLoading(false);
    };

    fetchSubjects();
  }, [submittedMarks]);

  const handleMarksChange = (subjectName, value) => {
    setMarks((prev) => ({
      ...prev,
      [subjectName]: value,
    }));
  };

  const submitMarks = async (subjectName) => {
    const prelimMarks = marks[subjectName];

    if (!prelimMarks) {
      toast.error("Please enter prelims marks before submitting.");
      return;
    }

    try {
      await axios.post(`/student/marks/${subjectName}`, {
        marks: prelimMarks,
      });

      setSubmittedMarks((prev) => ({
        ...prev,
        [subjectName]: true,
      }));

      setEditModes((prev) => ({
        ...prev,
        [subjectName]: false,
      }));

      toast.success("Marks submitted successfully");
    } catch (err) {
      console.error("Error submitting marks:", err);
      toast.error("Failed to submit marks");
    }
  };

  const toggleEditMode = (subjectName) => {
    setEditModes((prev) => ({
      ...prev,
      [subjectName]: !prev[subjectName],
    }));
  };

  return (
    <motion.div
      key="student-table"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="space-y-4">
        {/* Loading & Empty State */}
        {loading ? (
          <p className="text-blue-300">Loading...</p>
        ) : subjects.length === 0 ? (
          <p className="text-blue-300">No subjects available.</p>
        ) : (
          <>
            <motion.div
              key="student-table"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="overflow-x-auto bg-[#0a0a0a] p-6 shadow-lg rounded-lg border border-[#00eaff]"
            >
              <h3 className="text-2xl font-bold mb-4 text-[#00eaff]">
                Subject Status
              </h3>

              <motion.table
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="min-w-full border border-[#00eaff] rounded-lg overflow-hidden"
              >
                <thead>
                  <tr className="bg-gray-900 text-[#00eaff] font-semibold border-b border-[#00eaff]">
                    <th className="py-3 px-4 text-left tracking-wide">
                      Subject
                    </th>
                    <th className="py-3 px-4 text-center tracking-wide">
                      Marks
                    </th>
                    <th className="py-3 px-4 text-center tracking-wide">
                      Practical
                    </th>
                    <th className="py-3 px-4 text-center tracking-wide">
                      Theory
                    </th>
                    <th className="py-3 px-4 text-center tracking-wide">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {subjects.map((subject, index) => (
                    <motion.tr
                      key={subject.subjectStatusSchema}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`border-t border-[#00eaff] ${
                        index % 2 === 0 ? "bg-black" : "bg-gray-900"
                      } hover:bg-gray-800 hover:shadow-[0_0_15px_#00eaff] transition`}
                    >
                      <td className="py-4 px-4 text-white">
                        {subject.subjectStatusSchema}
                      </td>

                      {/* Marks Column */}
                      <td className="py-4 px-4 text-center">
                        {editModes[subject.subjectStatusSchema] ? (
                          <input
                            type="number"
                            value={marks[subject.subjectStatusSchema] || ""}
                            onChange={(e) =>
                              handleMarksChange(
                                subject.subjectStatusSchema,
                                e.target.value
                              )
                            }
                            className="border border-[#00eaff] bg-transparent text-white px-2 py-1 w-20 focus:ring-2 focus:ring-[#00eaff] rounded outline-none"
                          />
                        ) : (
                          <span className="font-semibold text-white">
                            {subject.marks}
                          </span>
                        )}
                      </td>

                      {/* Practical Status */}
                      <td className="py-4 px-4 text-center">
                        <span
                          className={`px-6 py-2 text-sm font-bold transition-all duration-300 bg-clip-text text-transparent ${
                            subject.practicalStatus === "approved"
                              ? "bg-gradient-to-r from-green-400 to-green-600 shadow-green-500/80 hover:shadow-green-400/90"
                              : subject.practicalStatus === "rejected"
                              ? "bg-gradient-to-r from-red-400 to-red-600 shadow-red-500/80 hover:shadow-red-400/90"
                              : "bg-gradient-to-r from-yellow-400 to-yellow-600 shadow-yellow-500/80 hover:shadow-yellow-400/90"
                          }`}
                        >
                          {subject.practicalStatus}
                        </span>
                      </td>

                      {/* Theory Status */}
                      <td className="py-4 px-4 text-center">
                        <span
                          className={`px-6 py-2 text-sm font-bold transition-all duration-300 bg-clip-text text-transparent ${
                            subject.theoryStatus === "approved"
                              ? "bg-gradient-to-r from-green-400 to-green-600 shadow-green-500/80 hover:shadow-green-400/90"
                              : subject.theoryStatus === "rejected"
                              ? "bg-gradient-to-r from-red-400 to-red-600 shadow-red-500/80 hover:shadow-red-400/90"
                              : "bg-gradient-to-r from-yellow-400 to-yellow-600 shadow-yellow-500/80 hover:shadow-yellow-400/90"
                          }`}
                        >
                          {subject.theoryStatus}
                        </span>
                      </td>

                      {/* Actions Column */}
                      <td className="py-4  px-4 ">
                        {editModes[subject.subjectStatusSchema] ? (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              submitMarks(subject.subjectStatusSchema)
                            }
                            className="px-4 py-2 bg-[#00eaff] text-black text-sm font-medium rounded-md border border-[#00eaff] hover:bg-[#0099cc] transition"
                          >
                            Save
                          </motion.button>
                        ) : (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              toggleEditMode(subject.subjectStatusSchema)
                            }
                            className="px-4 py-2 bg-gray-700 text-white text-sm font-medium rounded-md border border-gray-600 hover:bg-gray-600 transition"
                          >
                            Edit
                          </motion.button>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </motion.table>
              <h3 className="text-2xl font-bold mb-4 text-[#00eaff]">
                Teacher Section
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Class Teacher Status */}
                <div className="p-4 border flex space-x-8 border-[#00eaff] rounded-md bg-gray-900">
                  <h4 className="text-lg font-semibold  text-white mb-2">
                    Class Teacher Status
                  </h4>
                  <p
                    className={`text-xl font-bold  bg-clip-text text-transparent ${
                      classTeacher === "approved"
                        ? "bg-gradient-to-r from-green-400 to-green-600 shadow-green-500/80"
                        : classTeacher === "rejected"
                        ? "bg-gradient-to-r from-red-400 to-red-600 shadow-red-500/80"
                        : "bg-gradient-to-r from-yellow-400 to-yellow-600 shadow-yellow-500/80"
                    }`}
                  >
                    {classTeacher}
                  </p>
                </div>

                {/* HOD Status */}
                <div className="p-4 border flex space-x-8 border-[#00eaff] rounded-md bg-gray-900">
                  <h4 className="text-lg font-semibold text-white mb-2">
                    HOD Status
                  </h4>
                  <p
                    className={`text-xl font-bold bg-clip-text text-transparent ${
                      hod === "approved"
                        ? "bg-gradient-to-r from-green-400 to-green-600 shadow-green-500/80"
                        : hod === "rejected"
                        ? "bg-gradient-to-r from-red-400 to-red-600 shadow-red-500/80"
                        : "bg-gradient-to-r from-yellow-400 to-yellow-600 shadow-yellow-500/80"
                    }`}
                  >
                    {hod}
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default StudentDashboard;
