import { useMutation, useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import useApi from "../../hooks/useApi";
import { endpoints } from "../../services/apiEndpoints";
import { useUser } from "../../context/AuthContext";

const TaskCreate: React.FC = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "Pending",
    assignedTo: "",
  });

  const navigate = useNavigate();
  const { request } = useApi("post");
  const { request: fetchUsers } = useApi("get");

   const {user}=useUser()
  const isAdmin = user.role === "admin";

  // ✅ Fetch users if admin
  const { data: usersData } = useQuery({
    queryKey: ["nonAdminUsers"],
    queryFn: async () => {
      if (!isAdmin) return [];
      const { response } = await fetchUsers(endpoints.USERS.NON_ADMINS);
      return response?.data || [];
    },
    enabled: isAdmin,
  });

  // ✅ Create task mutation
  const createTaskMutation = useMutation({
    mutationFn: async () => {
      const payload = isAdmin ? { ...form } : { ...form, assignedTo: undefined };
      const { response, error } = await request(endpoints.TASKS.BASE, payload);
      if (error) throw error;
      return response?.data;
    },
    onSuccess: () => {
      toast.success("Task created successfully!");
      navigate("/tasks");
    },
    onError: () => toast.error("Failed to create task!"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createTaskMutation.mutate();
  };

  return (
    <>
      <Navbar />
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-lg p-6 w-96"
        >
          <h1 className="text-2xl font-bold mb-4 text-center">Create Task</h1>

          <input
            type="text"
            placeholder="Title"
            className="border w-full p-2 mb-3 rounded"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />

          <textarea
            placeholder="Description"
            className="border w-full p-2 mb-3 rounded"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <select
            className="border w-full p-2 mb-3 rounded"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          {isAdmin && (
            <select
              className="border w-full p-2 mb-3 rounded"
              value={form.assignedTo}
              onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
              required
            >
              <option value="">Select User</option>
              {usersData?.map((u: any) => (
                <option key={u._id} value={u._id}>
                  {u.name} ({u.email})
                </option>
              ))}
            </select>
          )}

          <button
            type="submit"
            disabled={createTaskMutation.isPending}
            className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
          >
            {createTaskMutation.isPending ? "Creating..." : "Create Task"}
          </button>
        </form>
      </div>
    </>
  );
};

export default TaskCreate;
