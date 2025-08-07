import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "../../../services/api";
import { useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";

const SubjectView = () => {
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState({});
  const [selectedTeachers, setSelectedTeachers] = useState({});
  const { user } = useContext(AuthContext);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [subjectRes, teacherRes] = await Promise.all([
        axios.get("class-teacher/subjects"),
        axios.get("class-teacher/teachers"),
      ]);

      const subjects = subjectRes.data.subjects;
      const teachers = teacherRes.data.teachers;

      const updatedSubjects = subjects.map((subject) => {
        const theoryTeacher = teachers.find((teacher) =>
          teacher.subject.some(
            (s) => s.name === subject.name && s.role === "theoryTeacher"
          )
        );

        const assignmentTeacher = teachers.find((teacher) =>
          teacher.subject.some(
            (s) => s.name === subject.name && s.role === "assignmentTeacher"
          )
        );

        return {
          ...subject,
          theoryTeacher: theoryTeacher ? theoryTeacher.name : "",
          assignmentTeacher: assignmentTeacher ? assignmentTeacher.name : "",
        };
      });

      setSubjects(updatedSubjects);
      setTeachers(teachers);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleTeacherChange = (subjectName, teacherId, role) => {
    setSelectedTeachers((prev) => ({
      ...prev,
      [subjectName]: { ...prev[subjectName], [role]: teacherId },
    }));
  };

  const handleUpdate = async (subjectName) => {
    try {
      const subject = selectedTeachers[subjectName];
      if (!subject || (!subject.theoryTeacher && !subject.assignmentTeacher)) {
        console.error("No teacher selected for update");
        return;
      }

      const currentSubject = subjects.find((s) => s.name === subjectName);

      // ✅ Fix: Get previous teacher IDs
      const previousTheoryTeacherId =
        teachers.find((t) => t.name === currentSubject?.theoryTeacher)?._id ||
        "";

      const previousAssignmentTeacherId =
        teachers.find((t) => t.name === currentSubject?.assignmentTeacher)
          ?._id || "";

      const requests = [];

      if (subject.theoryTeacher) {
        requests.push(
          axios.post("class-teacher/assign-teacher", {
            subjectName,
            teacherId: subject.theoryTeacher,
            role: "theoryTeacher",
            previousTeacherId: previousTheoryTeacherId, // ✅ Fix
            division: user.division,
            semester: user.semester,
          })
        );
      }

      if (subject.assignmentTeacher) {
        requests.push(
          axios.post("class-teacher/assign-teacher", {
            subjectName,
            teacherId: subject.assignmentTeacher,
            role: "assignmentTeacher",
            previousTeacherId: previousAssignmentTeacherId, // ✅ Fix
            division: user.division,
            semester: user.semester,
          })
        );
      }

      await Promise.all(requests); // ✅ Fix: Wait before fetching data

      fetchData(); // ✅ Now update UI after changes are saved

      setEditMode((prev) => ({ ...prev, [subjectName]: false }));
    } catch (err) {
      console.error("Error updating teacher assignment:", err);
    }
  };

  return (
    <div className="bg-black  ">
      {loading ? (
        <div className="flex justify-center items-center h-48">
          <div className="spinner-border animate-spin border-4 border-[#00eaff] rounded-full w-12 h-12"></div>
        </div>
      ) : (
        <>
          <h2 className="text-xl font-semibold text-[#00eaff] mb-4">
            Assign Teachers
          </h2>

          <motion.table
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="min-w-full border border-[#00eaff] rounded-lg overflow-hidden"
          >
            <thead>
              <tr className="bg-gray-900 text-[#00eaff] font-semibold border-b border-[#00eaff]">
                <th className="py-3 px-4 text-left tracking-wide">Subject</th>
                <th className="py-3 px-4 text-center tracking-wide">
                  Theory Teacher
                </th>
                <th className="py-3 px-4 text-center tracking-wide">
                  Assignment Teacher
                </th>
                <th className="py-3 px-4 text-center tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((subject, index) => (
                <motion.tr
                  key={subject.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className={`border-t border-[#00eaff] ${
                    index % 2 === 0 ? "bg-black" : "bg-gray-900"
                  } hover:bg-gray-800 hover:shadow-[0_0_15px_#00eaff] transition`}
                >
                  <td className="py-4 px-4 text-white">{subject.name}</td>

                  {/* Theory Teacher Selection */}
                  <td className="py-4 px-4 text-center">
                    {editMode[subject.name] ? (
                      <select
                        className="border border-[#00eaff] bg-transparent text-white px-2 py-1 w-40 focus:ring-2 focus:ring-[#00eaff] rounded outline-none"
                        value={
                          selectedTeachers[subject.name]?.theoryTeacher ||
                          teachers.find((t) => t.name === subject.theoryTeacher)
                            ?._id ||
                          ""
                        }
                        onChange={(e) =>
                          handleTeacherChange(
                            subject.name,
                            e.target.value,
                            "theoryTeacher"
                          )
                        }
                      >
                        <option
                          className="bg-gray-900 text-white border border-purple-500 p-3 rounded-lg"
                          value=""
                        >
                          Select Teacher
                        </option>
                        {teachers.map((teacher) => (
                          <option
                            className="bg-gray-900 text-white border border-purple-500 p-3 rounded-lg"
                            key={teacher._id}
                            value={teacher._id}
                          >
                            {teacher.name}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className="font-semibold text-white">
                        {subject.theoryTeacher || "N/A"}
                      </span>
                    )}
                  </td>

                  {/* Assignment Teacher Selection */}
                  <td className="py-4 px-4 text-center">
                    {editMode[subject.name] ? (
                      <select
                        className="border border-[#00eaff] bg-transparent text-white px-2 py-1 w-40 focus:ring-2 focus:ring-[#00eaff] rounded outline-none"
                        value={
                          selectedTeachers[subject.name]?.assignmentTeacher ||
                          ""
                        }
                        onChange={(e) =>
                          handleTeacherChange(
                            subject.name,
                            e.target.value,
                            "assignmentTeacher"
                          )
                        }
                      >
                        <option
                          className="bg-gray-900 text-white border border-purple-500 p-3 rounded-lg"
                          value=""
                        >
                          Select Teacher
                        </option>
                        {teachers.map((teacher) => (
                          <option
                            className="bg-gray-900 text-white border border-purple-500 p-3 rounded-lg"
                            key={teacher._id}
                            value={teacher._id}
                          >
                            {teacher.name}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className="font-semibold text-white">
                        {subject.assignmentTeacher || "N/A"}
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-4 text-center">
                    {editMode[subject.name] ? (
                      <button
                        className="px-4 py-2 bg-[#00eaff] text-black text-sm font-medium rounded-md border border-[#00eaff] hover:bg-[#0099cc] transition"
                        onClick={() => handleUpdate(subject.name)}
                      >
                        Update
                      </button>
                    ) : (
                      <button
                        className="px-4 py-2 bg-gray-700 text-white text-sm font-medium rounded-md border border-gray-600 hover:bg-gray-600 transition"
                        onClick={() =>
                          setEditMode((prev) => ({
                            ...prev,
                            [subject.name]: true,
                          }))
                        }
                      >
                        Edit
                      </button>
                    )}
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

export default SubjectView;
