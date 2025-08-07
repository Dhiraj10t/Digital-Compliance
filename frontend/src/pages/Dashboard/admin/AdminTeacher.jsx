import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "../../../services/api";
import { toast } from "react-toastify";

const AdminTeacher = () => {
  const [view, setView] = useState("add"); // "view" for viewing teachers list, "add" for adding a teacher
  const [loading, setLoading] = useState(false);
  const [teachers, setTeachers] = useState([]);
  const [newTeacher, setNewTeacher] = useState({
    name: "",
    email: "",
    password: "",
    subject: [],
    role: "",
    year: "",
    branch: "",
    semester: "",
    division: "",
  });
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");

  const yearOptions = ["1", "2", "3", "4"];
  const branchOptions = [
    "Computer",
    "Electronics and Telecommunication",
    "Information Technology",
    "AI and ML",
    "Electrical",
  ];

  useEffect(() => {
    if (view === "view") {
      fetchTeachers();
    }
  }, [view]);

  const fetchTeachers = async () => {
    setLoading(true);
    try {
      const response = await axios.get("/admin/teachers");
      console.log("response", response);
      setTeachers(response.data.teachers || []);
    } catch (error) {
      console.error("Error fetching teachers:", error);
      toast.error("Failed to fetch teachers.");
    } finally {
      setLoading(false);
    }
  };

  // Filtering teachers based on search and role filter
  const filteredTeachers = teachers.filter((teacher) => {
    const nameOrSubjectMatch =
      teacher.name.toLowerCase().includes(search.toLowerCase()) ||
      (Array.isArray(teacher.subject)
        ? teacher.subject.some((sub) =>
            sub.toLowerCase().includes(search.toLowerCase())
          )
        : teacher.subject?.toLowerCase().includes(search.toLowerCase()));

    const roleMatch = roleFilter
      ? teacher.role.toLowerCase() === roleFilter.toLowerCase()
      : true;

    return nameOrSubjectMatch && roleMatch;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("newTeacher", newTeacher);
      const response = await axios.post("/admin/teachers", newTeacher);
      toast.success(response.data.message || "Teacher added successfully!");
      setNewTeacher({
        name: "",
        email: "",
        password: "",
        subject: [],
        role: "",
        year: "",
        branch: "",
        semester: "",
        division: "",
      });
      fetchTeachers(); // Fetch updated list
      setView("view"); // Return to view mode after adding
    } catch (error) {
      console.error("Error adding teacher:", error);
      toast.error("Failed to add teacher.");
    }
  };

  const handleViewDetails = (teacher) => {
    console.log(teacher);
  };

  return (
    <div className=" bg-black   text-gray-100 rounded-lg">
      <h3 className="text-2xl font-bold mb-4 text-white">Teachers</h3>
      <div className="flex space-x-4 mb-6">
        <button
          className={`px-4 py-2 rounded shadow ${
            view === "add"
              ? "bg-gradient-to-br from-cyan-500 to-cyan-600 text-white"
              : "bg-cyan-900/30 text-cyan-800 dark:text-cyan-200 border border-cyan-500 shadow-cyan-500 hover:bg-cyan-800/50 "
          }`}
          onClick={() => setView("add")}
        >
          Add Teacher
        </button>

        <button
          className={`px-4 py-2 rounded shadow ${
            view === "view"
              ? "bg-gradient-to-br from-cyan-500 to-cyan-600 text-white"
              : "bg-cyan-900/30 text-cyan-800 dark:text-cyan-200 border border-cyan-500 shadow-cyan-500 hover:bg-cyan-800/50 "
          }`}
          onClick={() => setView("view")}
        >
          View Teachers
        </button>
      </div>
      {view === "add" ? (
        <motion.div
          key="add" // Forces re-mount when view changes
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="bg-black p-6 rounded shadow w-full"
        >
          <h4 className="font-semibold mb-4 text-lg">Add Teacher</h4>
          <form onSubmit={handleSubmit}>
            {/* Common Details */}
            <div className="flex space-x-8 mb-6">
              <motion.input
                whileFocus={{ scale: 1.05 }}
                type="text"
                className="w-full p-3 border border-cyan-500 bg-gray-900 text-cyan-300 rounded focus:ring-2 focus:ring-cyan-400"
                placeholder="Teacher Name"
                value={newTeacher.name}
                onChange={(e) =>
                  setNewTeacher({ ...newTeacher, name: e.target.value })
                }
              />
              <motion.input
                whileFocus={{ scale: 1.05 }}
                type="email"
                className="w-full p-3 border border-cyan-500 bg-gray-900 text-cyan-300 rounded focus:ring-2 focus:ring-cyan-400"
                placeholder="Teacher Email"
                value={newTeacher.email}
                onChange={(e) =>
                  setNewTeacher({ ...newTeacher, email: e.target.value })
                }
              />
            </div>

            <div className="flex space-x-8 mb-6">
              <motion.input
                whileFocus={{ scale: 1.05 }}
                type="password"
                className="w-full p-3 border border-cyan-500 bg-gray-900 text-cyan-300 rounded focus:ring-2 focus:ring-cyan-400"
                placeholder="Teacher Password"
                value={newTeacher.password}
                onChange={(e) =>
                  setNewTeacher({ ...newTeacher, password: e.target.value })
                }
              />
              <motion.select
                whileFocus={{ scale: 1.05 }}
                className="w-full p-3 border border-cyan-500 bg-gray-900 text-cyan rounded focus:ring-2 focus:ring-cyan-400"
                value={newTeacher.branch}
                onChange={(e) =>
                  setNewTeacher({ ...newTeacher, branch: e.target.value })
                }
              >
                <option value="">Branch</option>
                {branchOptions.map((branch, idx) => (
                  <option key={idx} value={branch}>
                    {branch}
                  </option>
                ))}
              </motion.select>
              <motion.select
                whileFocus={{ scale: 1.05 }}
                className="w-full p-3 border border-cyan-500 bg-gray-900 text-white rounded focus:ring-2 focus:ring-cyan-400"
                value={newTeacher.role}
                onChange={(e) =>
                  setNewTeacher({ ...newTeacher, role: e.target.value })
                }
              >
                <option value="">Select Role</option>
                <option value="teacher">Add Teacher</option>
                <option value="admin">Add Admin</option>
                <option value="hod">Add HOD</option>
              </motion.select>
            </div>

            {/* Dynamic Fields Based on Role */}
            {newTeacher.role === "teacher" && (
              <div className="flex space-x-4 mb-4">
                <motion.select
                  whileFocus={{ scale: 1.05 }}
                  className="w-full p-3 border border-cyan-500 bg-gray-900 text-cyan rounded focus:ring-2 focus:ring-cyan-400"
                  value={newTeacher.year}
                  onChange={(e) =>
                    setNewTeacher({ ...newTeacher, year: e.target.value })
                  }
                >
                  <option value="">Year</option>
                  {yearOptions.map((yr, idx) => (
                    <option key={idx} value={yr}>
                      {yr}
                    </option>
                  ))}
                </motion.select>
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="px-6 py-3 bg-gradient-to-br from-cyan-600 to-cyan-800 text-white rounded shadow w-full"
            >
              Add Teacher
            </motion.button>
          </form>
        </motion.div>
      ) : view === "view" ? (
        <motion.div
          key="view" // Forces re-mount when view changes
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="space-y-4">
            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-wrap gap-4 mb-6 items-center"
            >
              <motion.input
                whileFocus={{ scale: 1.05 }}
                type="text"
                placeholder="Search by Name or Subject"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="p-3 border border-cyan-500 bg-gray-900 text-cyan-300 rounded focus:ring-2 focus:ring-cyan-400 focus:shadow-[0_0_8px_rgba(0,255,255,0.5)]"
              />

              <motion.select
                whileFocus={{ scale: 1.05 }}
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="p-3 border border-cyan-500 bg-gray-900 text-cyan-300 rounded focus:ring-2 focus:ring-cyan-400 focus:shadow-[0_0_8px_rgba(0,255,255,0.5)]"
              >
                <option value="">All Roles</option>
                <option value="teacher">Teacher</option>
                <option value="classTeacher">Class Teacher</option>
                <option value="hod">HOD</option>
                <option value="admin">Admin</option>
              </motion.select>
            </motion.div>

            {loading ? (
              <p className="text-gray-500">Loading...</p>
            ) : filteredTeachers.length === 0 ? (
              <p className="text-gray-500">No teachers available.</p>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="overflow-x-auto bg-black p-6 shadow-lg rounded-lg"
              >
                <h3 className="text-2xl font-bold mb-4 text-white">
                  Teacher List
                </h3>

                <motion.table
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="min-w-full border border-cyan-700 rounded-lg overflow-hidden"
                >
                  <thead>
                    <tr className="bg-gray-900 text-cyan-300 font-semibold border-b border-cyan-600">
                      <th className="py-3 px-4 uppercase text-left tracking-wide">
                        Name
                      </th>
                      <th className="py-3 px-4 uppercase text-left tracking-wide">
                        Branch
                      </th>
                      <th className="py-3 px-4 uppercase text-left tracking-wide">
                        Role
                      </th>

                      <th className="py-3 px-4 uppercase text-left tracking-wide ">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTeachers.map((teacher, index) => (
                      <motion.tr
                        key={teacher._id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className={`border-t border-cyan-700 ${
                          index % 2 === 0 ? "bg-black" : "bg-gray-900"
                        } hover:bg-gray-800 transition`}
                      >
                        <td className="py-4 px-4 text-white">{teacher.name}</td>

                        <td className="py-4 px-4 text-white">
                          {teacher.branch}
                        </td>
                        <td className="py-4 px-4 text-white">{teacher.role}</td>
                        <td className="py-4 px-4 text-center flex gap-2 ">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleViewDetails(teacher)}
                            className="px-4 py-2 bg-cyan-700 text-white text-sm font-medium rounded-md border border-cyan-500 hover:bg-cyan-600 transition"
                          >
                            View
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-4 py-2 bg-cyan-700 text-white text-sm font-medium rounded-md border border-cyan-500 hover:bg-cyan-600 transition"
                          >
                            Edit
                          </motion.button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </motion.table>
              </motion.div>
            )}
          </div>
        </motion.div>
      ) : null}
    </div>
  );
};

export default AdminTeacher;
