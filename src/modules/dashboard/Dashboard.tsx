import React from "react";
import Navbar from "../../components/Navbar";

const Dashboard: React.FC = () => {
  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-3">Dashboard</h1>
        <p className="text-gray-600">Welcome to your Task Manager Dashboard.</p>
      </div>
    </>
  );
};

export default Dashboard;
