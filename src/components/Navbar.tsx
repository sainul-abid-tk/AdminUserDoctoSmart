import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../context/AuthContext";

const Navbar: React.FC = () => {
  const navigate = useNavigate();
   const {user}=useUser()
  const isAdmin = user.role === "admin";
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between items-center">
      <h1 className="text-lg font-semibold">Task Manager</h1>
      <div className="space-x-4">
        <Link to="/dashboard" className="hover:underline">
          Dashboard
        </Link>
       { isAdmin&&<Link to="/register" className="hover:underline">
          Register
        </Link>}
        <Link to="/tasks" className="hover:underline">
          Tasks
        </Link>
        <button
          onClick={handleLogout}
          className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
