import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { FaUserCircle } from "react-icons/fa";

const UserInfoBar = () => {
  const { user } = useContext(AuthContext);

  const renderStudentInfo = () => (
    <div className="flex justify-end gap-12 ">
      <p>
        Roll No:{" "}
        <span className="text-white font-medium">{user.rollNumber}</span>
      </p>
      <p>
        Division:{" "}
        <span className="text-white font-medium">{user.division}</span>
      </p>
      <p>
        Branch: <span className="text-white font-medium">{user.branch}</span>
      </p>
      <p>
        Year: <span className="text-white font-medium">{user.year}</span>
      </p>
      <p>
        Semester:{" "}
        <span className="text-white font-medium">{user.semester}</span>
      </p>
    </div>
  );

  const renderTeacherInfo = () => {
    switch (user.role) {
      case "admin":
        return null;

      case "hod":
        return (
          <>
            <p>
              Branch:{" "}
              <span className="text-white font-medium">{user.branch}</span>
            </p>
          </>
        );

      case "classTeacher":
        return (
          <>
            <p>
              Branch:{" "}
              <span className="text-white font-medium">{user.branch}</span>
            </p>
            <p>
              Year: <span className="text-white font-medium">{user.year}</span>
            </p>
            <p>
              Division:{" "}
              <span className="text-white font-medium">{user.division}</span>
            </p>
            <p>
              Semester:{" "}
              <span className="text-white font-medium">{user.semester}</span>
            </p>
          </>
        );

      case "teacher":
      default:
        return (
          <>
            <p>
              Branch:{" "}
              <span className="text-white font-medium">{user.branch}</span>
            </p>
          </>
        );
    }
  };

  return (
    <div className="flex flex-col md:flex-row px-4 py-2 text-white border border-[#4a4a4a] rounded-md gap-3">
      {/* Left Section - Profile */}
      <div className="flex items-center gap-3 w-1/4">
        {user.profilePicture ? (
          <img
            src={user.profilePicture}
            alt="Profile"
            className="w-10 h-10 rounded-full border border-gray-500"
          />
        ) : (
          <FaUserCircle className="text-3xl text-gray-400" />
        )}

        <p className="text-md font-semibold">{user.name}</p>
        <span className="text-green-400 font-medium bg-green-800/40 px-4 py-1 rounded-full text-xs capitalize inline-block">
          {user.role}
        </span>
      </div>

      {/* Right Section - Dynamic Info */}
      <div className="w-3/4 flex px-5 flex-col justify-end gap-14 md:flex-row md:items-center  text-gray-300 ">
        {user.role === "student" ? renderStudentInfo() : renderTeacherInfo()}
      </div>
    </div>
  );
};

export default UserInfoBar;
