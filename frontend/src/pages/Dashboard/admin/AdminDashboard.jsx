import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiUsers, FiBook, FiShield, FiLayers } from "react-icons/fi";
import AdminTeacher from "./AdminTeacher";
import AdminCompliance from "./AdminCompliance";
import AdminClass from "./AdminClass";
import AdminStudent from "./AdminStudent";

const sections = [
  {
    key: "students",
    label: "Students",
    icon: <FiUsers size={24} />,
    component: <AdminStudent />,
    color: "purple",
    bg: "bg-purple-900/30",
    border: "border-purple-500 shadow-purple-500",
  },
  {
    key: "teachers",
    label: "Teachers",
    icon: <FiBook size={24} />,
    component: <AdminTeacher />,
    color: "cyan",
    bg: "bg-cyan-900/30",
    border: "border-cyan-500 shadow-cyan-500",
  },
  {
    key: "compliance",
    label: "Compliance",
    icon: <FiShield size={24} />,
    component: <AdminCompliance />,
    color: "blue",
    bg: "bg-blue-900/30",
    border: "border-blue-500 shadow-blue-500",
  },
  {
    key: "classes",
    label: "Classes",
    icon: <FiLayers size={24} />,
    component: <AdminClass />,
    color: "green",
    bg: "bg-black",
    border: "border-green-500 shadow-green-500",
  },
];

const AdminDashboard = () => {
  const [selectedView, setSelectedView] = useState("students");
  const activeSection = sections.find((s) => s.key === selectedView);

  return (
    <div className="min-h-screen bg-black flex flex-col py-10">
      {/* Navigation Buttons */}
      <motion.div
        className="flex space-x-6 mb-8"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
        }}
      >
        {sections.map(({ key, label, icon, border }) => (
          <motion.button
            key={key}
            onClick={() => setSelectedView(key)}
            className={`cursor-pointer px-6 py-4 rounded-lg flex w-fit text-white gap-3 transition-all duration-300 
              ${
                selectedView === key
                  ? `border-2 ${border} shadow-[0_0_20px_2px]`
                  : "border border-gray-700 hover:border-gray-500 hover:shadow-md"
              }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            aria-selected={selectedView === key}
          >
            {icon}
            <span className="font-semibold">{label}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Content Section */}
      <AnimatePresence mode="wait">
        {activeSection && (
          <motion.div
            key={activeSection.key}
            className={`p-6 sm:p-8 mt-6 rounded-xl shadow-lg border-2 ${activeSection.border} shadow-[0_0_20px_2px] ${activeSection.bg}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
          >
            {activeSection.component}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
