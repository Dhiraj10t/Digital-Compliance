import { useState, useEffect } from "react";
import axios from "../../../services/api"; // Import your axios instance
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Don't forget to import the styles
import { motion } from "framer-motion";

const AdminClass = () => {
  const [section, setSection] = useState("create");
  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({
    year: "",
    branch: "",
    divisions: [
      { name: "", classTeacher: "", subDivisions: [{ name: "", mentor: "" }] },
    ],
  });

  // Predefined branch options can be replaced with an API call if available
  const branchOptions = [
    "Computer",
    "Electrical",
    "Electronics and Telecommunication",
    "Information Technology",
    "AI and ML",
  ];

  useEffect(() => {
    if (section === "view") {
      fetchClasses();
    }
  }, [section]); // Fetch classes only when the section is set to "view"

  const fetchClasses = async () => {
    try {
      const response = await axios.get("/admin/classes"); // Replace with actual API endpoint
      setClasses(response.data || []);
      console.log(response.data);
    } catch (error) {
      console.error("Failed to fetch classes:", error);
    }
  };

  const handleChange = (e, index, subIndex) => {
    const { name, value } = e.target;
    let updatedDivisions = [...formData.divisions];

    if (name === "division") {
      updatedDivisions[index].name = value;
    } else if (name === "subdivision") {
      updatedDivisions[index].subDivisions[subIndex] = {
        ...updatedDivisions[index].subDivisions[subIndex], // ✅ Keep existing fields
        name: value,
      };
    }

    setFormData({ ...formData, divisions: updatedDivisions });
  };

  const addDivision = () => {
    setFormData({
      ...formData,
      divisions: [
        ...formData.divisions,
        {
          name: "",
          classTeacher: "",
          subDivisions: [{ name: "", mentor: "" }],
        },
      ],
    });
  };

  const addSubdivision = (index) => {
    let updatedDivisions = [...formData.divisions];

    // Push a new object for the subdivision, ensuring the structure matches
    updatedDivisions[index].subDivisions.push({ name: "", mentor: "" });

    setFormData({ ...formData, divisions: updatedDivisions });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("formData", formData);
      const response = await axios.post("/admin/classes", formData); // Replace with actual API endpoint
      console.log("Class created successfully:", response.data);

      // Reset the form data to default values
      setFormData({
        year: "",
        branch: "",
        divisions: [
          {
            name: "",
            classTeacher: "",
            subDivisions: [{ name: "", mentor: "" }],
          },
        ],
      });

      // Display success toast
      toast.success("Class created successfully!");
    } catch (error) {
      console.error("Failed to create class:", error);

      // Display error toast
      toast.error("Failed to create class. Please try again.");
    }
  };

  return (
    <div className="">
      {/* Toast Container */}
      <ToastContainer />
      {/* Toggle Buttons */}
      <h3 className="text-2xl font-bold mb-4 text-white">Classes</h3>
      {/* Tabs */}{" "}
      <div className="flex space-x-4 mb-6">
        <button
          className={`px-4 py-2 rounded shadow ${
            section === "create"
              ? "bg-gradient-to-br from-green-400 to-green-600 text-white"
              : "bg-green-900/30 text-green-800 dark:text-green-200 border border-green-500 shadow-green-500 hover:bg-green-800/50 "
          }`}
          onClick={() => setSection("create")}
        >
          Create Class
        </button>

        <button
          className={`px-4 py-2 rounded shadow ${
            section === "view"
              ? "bg-gradient-to-br from-green-500 to-green-600 text-white"
              : "bg-green-900/30 text-green-800 dark:text-green-200 border border-green-500 shadow-green-500 hover:bg-green-800/50 "
          }`}
          onClick={() => setSection("view")}
        >
          View Class
        </button>
      </div>
      {/* Create Class Section */}
      {section === "create" && (
        <form
          onSubmit={handleSubmit}
          className="bg-green-900/30  rounded-lg  border-green-500 shadow-lg"
        >
          <div className="grid grid-cols-1 my-5 md:grid-cols-2 gap-4">
            <div>
              <select
                className="w-full p-2 border border-green-500 rounded bg-green-900/40 text-green-300"
                value={formData.year}
                onChange={(e) =>
                  setFormData({ ...formData, year: e.target.value })
                }
                required
              >
                <option className="bg-black" value="">
                  Select Year
                </option>
                {[1, 2, 3, 4].map((year) => (
                  <option className="bg-black" key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <select
                name="branch"
                value={formData.branch}
                onChange={(e) =>
                  setFormData({ ...formData, branch: e.target.value })
                }
                className="w-full p-2 border border-green-500 rounded bg-green-900/40 text-green-300"
              >
                <option className="bg-black" value="" disabled>
                  Select Branch
                </option>
                {branchOptions.map((branch) => (
                  <option className="bg-black" key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Divisions */}
          <div className="space-y-4">
            {formData.divisions.map((division, divIndex) => (
              <div
                key={divIndex}
                className="p-4 border border-green-500 rounded-lg shadow-md bg-black flex flex-wrap items-center gap-4"
              >
                {/* Division Input */}
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-semibold text-green-300">
                    Division:
                  </label>
                  <input
                    type="text"
                    maxLength="1"
                    className="w-12 h-10 text-lg font-bold border border-green-500 rounded-lg text-center bg-green-900/50 text-green-200 focus:ring-2 focus:ring-green-400"
                    placeholder={String.fromCharCode(65 + divIndex)}
                    value={division.name}
                    onChange={(e) => {
                      const updatedDivisions = [...formData.divisions];
                      updatedDivisions[divIndex].name =
                        e.target.value.toUpperCase();
                      setFormData({ ...formData, divisions: updatedDivisions });
                    }}
                  />
                </div>

                {/* Subdivisions */}
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-semibold text-green-300">
                    Subdivisions:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {division.subDivisions.map((sub, subIndex) => (
                      <input
                        key={subIndex}
                        type="text"
                        className="w-14 h-10 text-lg border border-green-500 rounded-lg text-center bg-green-900/50 text-green-200 focus:ring-2 focus:ring-green-400"
                        placeholder={`${
                          division.name || String.fromCharCode(65 + divIndex)
                        }${subIndex + 1}`}
                        value={sub.name || ""}
                        onChange={(e) => {
                          const updatedDivisions = [...formData.divisions];
                          updatedDivisions[divIndex].subDivisions[subIndex] = {
                            ...updatedDivisions[divIndex].subDivisions[
                              subIndex
                            ],
                            name: e.target.value.toUpperCase(),
                          };
                          setFormData({
                            ...formData,
                            divisions: updatedDivisions,
                          });
                        }}
                      />
                    ))}
                  </div>

                  {/* Add Subdivision Button */}
                  <button
                    type="button"
                    className="px-3 py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700"
                    onClick={() => {
                      const updatedDivisions = [...formData.divisions];
                      updatedDivisions[divIndex].subDivisions.push({
                        name: "",
                        mentor: "",
                      });
                      setFormData({ ...formData, divisions: updatedDivisions });
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}

            {/* Add Division Button */}
            <button
              type="button"
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700"
              onClick={() =>
                setFormData({
                  ...formData,
                  divisions: [
                    ...formData.divisions,
                    {
                      name: "",
                      classTeacher: "",
                      subDivisions: [{ name: "", mentor: "" }],
                    },
                  ],
                })
              }
            >
              + Add Division
            </button>
          </div>

          <button
            type="submit"
            className="mt-6 px-6 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700"
          >
            Create Class
          </button>
        </form>
      )}
      {/* View Classes Section */}
      {section === "view" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="overflow-x-auto bg-black p-6 shadow-lg rounded-lg"
        >
          <h3 className="text-2xl font-bold mb-4 text-white">Class List</h3>

          {classes.length > 0 ? (
            <motion.table
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="min-w-full border border-green-700 rounded-lg overflow-hidden"
            >
              <thead>
                <tr className="bg-gray-900 text-green-300 font-semibold border-b border-green-600">
                  <th className="py-3 px-4 text-left tracking-wide">Branch</th>
                  <th className="py-3 px-4 text-left tracking-wide">Year</th>
                  <th className="py-3 px-4 text-left tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody>
                {classes.map((cls, index) => (
                  <motion.tr
                    key={cls.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className={`border-t border-green-700 ${
                      index % 2 === 0 ? "bg-black" : "bg-gray-900"
                    } hover:bg-gray-800 transition`}
                  >
                    <td className="py-4 px-4 text-white">{cls.branch}</td>
                    <td className="py-4 px-4 text-white">{cls.year}</td>
                    <td className="py-4 px-4 flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => console.log("Editing", cls)}
                        className="px-4 py-2 bg-green-700 text-white text-sm font-medium rounded-md border border-green-500 hover:bg-green-600 transition"
                      >
                        Edit
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => console.log("Deleting", cls)}
                        className="px-4 py-2 bg-green-700 text-white text-sm font-medium rounded-md border border-green-500 hover:bg-green-600 transition"
                      >
                        Delete
                      </motion.button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </motion.table>
          ) : (
            <p className="text-green-300">No classes found.</p>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default AdminClass;
