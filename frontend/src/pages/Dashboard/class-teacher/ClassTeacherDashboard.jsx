import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiUsers, FiBook, FiUserCheck } from "react-icons/fi";
import StudentView from "./StudentView";
import SubjectView from "./SubjectView";
import MentorView from "./MentorView ";

const sections = [
  {
    key: "student",
    label: "Students",
    icon: <FiUsers size={24} />,
    component: <StudentView />,
    color: "purple",
    bg: "bg-purple-900/30",
    border: "border-purple-500 shadow-purple-500",
  },
  {
    key: "subject",
    label: "Subjects",
    icon: <FiBook size={24} />,
    component: <SubjectView />,
    color: "cyan",
    bg: "bg-cyan-900/30",
    border: "border-cyan-500 shadow-cyan-500",
  },
  {
    key: "mentor",
    label: "Mentors",
    icon: <FiUserCheck size={24} />,
    component: <MentorView />,
    color: "blue",
    bg: "bg-blue-900/30",
    border: "border-blue-500 shadow-blue-500",
  },
];

const ClassTeacherDashboard = () => {
  const [selectedView, setSelectedView] = useState(
    localStorage.getItem("classTeacherTab") || "student"
  );

  const activeSection = sections.find((s) => s.key === selectedView);

  const handleTabChange = (view) => {
    setSelectedView(view);
    localStorage.setItem("classTeacherTab", view);
  };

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
            onClick={() => handleTabChange(key)}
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

export default ClassTeacherDashboard;
