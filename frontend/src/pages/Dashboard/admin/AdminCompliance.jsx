import { useState, useEffect } from "react";
import axios from "../../../services/api";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const AdminCompliance = () => {
  const [view, setView] = useState("create");
  const [year, setYear] = useState("");
  const [branch, setBranch] = useState("");
  const [semester, setSemester] = useState("");
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedForm, setSelectedForm] = useState(null);
  const [newSubject, setNewSubject] = useState({
    name: "",
  });
  const [subjects, setSubjects] = useState([]); // State to store the list of subjects

  useEffect(() => {
    if (view === "view") {
      fetchForms();
    }
  }, [view]);

  const fetchForms = async () => {
    setLoading(true);
    try {
      const response = await axios.get("/admin/compliance-forms");
      setForms(response.data.complianceForms || []);
    } catch (error) {
      console.error("Error fetching forms:", error);
      toast.error("Failed to fetch compliance forms.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!year || !branch || !semester || subjects.length === 0) {
      toast.error("Please fill in all required fields and add subjects!");
      return;
    }

    try {
      const response = await axios.post("/admin/compliance-forms", {
        year,
        branch,
        semester,
        subjects,
      });
      toast.success(
        response.data.message || "Compliance form created successfully!"
      );
      setYear("");
      setBranch("");
      setSemester("");
      setSubjects([]);
    } catch (error) {
      console.error("Error creating compliance form:", error);
      toast.error("Failed to create compliance form.");
    }
  };

  const handleViewDetails = (form) => {
    setSelectedForm(form);
    setView("view-details");
  };

  const handleAddSubject = () => {
    if (!newSubject.name) {
      toast.error("Please fill in all subject fields.");
      return;
    }

    // Add new subject to the subjects list
    setSubjects([...subjects, newSubject]);
    setNewSubject({ name: "" });
  };

  const handleRemoveSubject = (index) => {
    const updatedSubjects = subjects.filter((_, i) => i !== index);
    setSubjects(updatedSubjects);
  };

  return (
    <div className="bg-black/30  rounded-lg">
      <h3 className="text-2xl font-bold mb-4 text-white">Compliance Forms</h3>
      {/* Tabs */}{" "}
      <div className="flex space-x-4 mb-6">
        <button
          className={`px-4 py-2 rounded shadow ${
            view === "create"
              ? "bg-gradient-to-br from-blue-400 to-blue-600 text-white"
              : "bg-blue-900/30 text-blue-800 dark:text-blue-200 border border-blue-500 shadow-blue-500 hover:bg-blue-800/50 "
          }`}
          onClick={() => setView("create")}
        >
          Create Form
        </button>

        <button
          className={`px-4 py-2 rounded shadow ${
            view === "view"
              ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white"
              : "bg-blue-900/30 text-blue-800 dark:text-blue-200 border border-blue-500 shadow-blue-500 hover:bg-blue-800/50 "
          }`}
          onClick={() => setView("view")}
        >
          View Form
        </button>
      </div>
      {view === "create" ? (
        <div className="bg-black/50 p-6 rounded-lg shadow-md ">
          <h4 className="font-semibold text-white mb-4">
            Create Compliance Form
          </h4>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                {
                  label: "Year",
                  value: year,
                  setValue: setYear,
                  options: ["1", "2", "3", "4"],
                },
                {
                  label: "Branch",
                  value: branch,
                  setValue: setBranch,
                  options: [
                    "Computer",
                    "Electrical",
                    "Electronics and Telecommunication",
                    "IT",
                    "AI and ML",
                  ],
                },
                {
                  label: "Semester",
                  value: semester,
                  setValue: setSemester,
                  options: Array.from({ length: 8 }, (_, i) =>
                    (i + 1).toString()
                  ),
                },
              ].map(({ label, value, setValue, options }, index) => (
                <select
                  key={index}
                  className="border border-blue-500 px-4 py-2 rounded bg-black/40 text-blue-300"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                >
                  <option value="">{`Select ${label}`}</option>
                  {options.map((opt, idx) => (
                    <option key={idx} value={opt}>
                      {label === "Year"
                        ? `${opt} year`
                        : label === "Semester"
                        ? `Semester ${opt}`
                        : opt}
                    </option>
                  ))}
                </select>
              ))}
            </div>

            {/* Add Subject Section */}
            <div className="mb-6">
              <h5 className="font-semibold text-blue-400 mb-2">Add Subjects</h5>
              <div className="grid grid-cols-4 gap-4 mb-4">
                <input
                  type="text"
                  className="border border-blue-500 px-4 py-2 rounded bg-black/40 text-blue-300"
                  placeholder="Subject Name"
                  value={newSubject.name}
                  onChange={(e) =>
                    setNewSubject({ ...newSubject, name: e.target.value })
                  }
                />
                <button
                  type="button"
                  className="bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded hover:bg-blue-500 px-4 py-2"
                  onClick={handleAddSubject}
                >
                  Add Subject
                </button>
              </div>

              {subjects.length > 0 && (
                <div className="space-y-4">
                  {subjects.map((subject, index) => (
                    <div
                      key={index}
                      className="p-4 bg-black/40 rounded shadow-md flex justify-between"
                    >
                      <p className="text-blue-300 font-semibold">
                        {subject.name}
                      </p>
                      <button
                        className="text-blue-400 hover:text-blue-500"
                        onClick={() => handleRemoveSubject(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded shadow hover:bg-blue-500"
            >
              Submit Compliance Form
            </button>
          </form>
        </div>
      ) : (
        <motion.div
          key="view"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="space-y-4">
            {/* Loading & Empty State */}
            {loading ? (
              <p className="text-blue-300">Loading...</p>
            ) : forms.length === 0 ? (
              <p className="text-blue-300">No compliance forms available.</p>
            ) : (
              <motion.div
                key="view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="space-y-4">
                  {loading ? (
                    <p className="text-blue-300">Loading...</p>
                  ) : forms.length === 0 ? (
                    <p className="text-blue-300">
                      No compliance forms available.
                    </p>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-x-auto bg-black p-6 shadow-lg rounded-lg"
                    >
                      <h3 className="text-2xl font-bold mb-4 text-white">
                        Previous Compliance Forms
                      </h3>

                      <motion.table
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="min-w-full border border-blue-700 rounded-lg overflow-hidden"
                      >
                        <thead>
                          <tr className="bg-gray-900 text-blue-300 font-semibold border-b border-blue-600">
                            <th className="py-3 px-4 text-left tracking-wide">
                              Year
                            </th>
                            <th className="py-3 px-4 text-left tracking-wide">
                              Branch
                            </th>
                            <th className="py-3 px-4 text-left tracking-wide">
                              Semester
                            </th>
                            <th className="py-3 px-4 text-left tracking-wide">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {forms.map((form, index) => (
                            <motion.tr
                              key={form._id}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.3, delay: index * 0.1 }}
                              className={`border-t border-blue-700 ${
                                index % 2 === 0 ? "bg-black" : "bg-gray-900"
                              } hover:bg-gray-800 transition`}
                            >
                              <td className="py-4 px-4 text-white">
                                {form.year}
                              </td>
                              <td className="py-4 px-4 text-white">
                                {form.branch}
                              </td>
                              <td className="py-4 px-4 text-white">
                                {form.semester}
                              </td>
                              <td className="py-4 px-4 flex gap-2">
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => console.log("Editing", form)}
                                  className="px-4 py-2 bg-blue-700 text-white text-sm font-medium rounded-md border border-blue-500 hover:bg-blue-600 transition"
                                >
                                  Edit
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => console.log("Deleting", form)}
                                  className="px-4 py-2 bg-blue-700 text-white text-sm font-medium rounded-md border border-blue-500 hover:bg-blue-600 transition"
                                >
                                  Delete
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
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default AdminCompliance;
