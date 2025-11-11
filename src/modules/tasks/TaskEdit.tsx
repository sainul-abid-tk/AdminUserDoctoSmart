import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import useApi from "../../hooks/useApi";
import { endpoints } from "../../services/apiEndpoints";
import Navbar from "../../components/Navbar";
import { useUser } from "../../context/AuthContext";

const TaskEdit: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { request: getTask } = useApi("get");
  const { request: updateTask } = useApi("put");
  const { request: fetchUsers } = useApi("get");

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "Pending",
    assignedTo: "",
  });

   const {user}=useUser()
  const isAdmin = user.role === "admin";

  // ✅ Fetch Task
  const { data: taskData, isLoading: taskLoading } = useQuery({
    queryKey: ["task", id],
    queryFn: async () => {
      const { response } = await getTask(`${endpoints.TASKS.BASE}/${id}`);
      return response?.data;
    },
  });

  useEffect(() => {
    if (taskData) {
      setForm({
        title: taskData.title || "",
        description: taskData.description || "",
        status: taskData.status || "Pending",
        assignedTo: taskData.assignedTo?._id || "",
      });
    }
  }, [taskData]);

  // ✅ Fetch non-admin users if admin
  const { data: usersData } = useQuery({
    queryKey: ["nonAdminUsers"],
    queryFn: async () => {
      if (!isAdmin) return [];
      const { response } = await fetchUsers(endpoints.USERS.NON_ADMINS);
      return response?.data || [];
    },
    enabled: isAdmin,
  });

  // ✅ Update Task Mutation
  const updateTaskMutation = useMutation({
    mutationFn: async () => {
      const payload = isAdmin ? { ...form } : { title: form.title, description: form.description, status: form.status };
      const { response, error } = await updateTask(
        `${endpoints.TASKS.BASE}/${id}`,
        payload
      );
      if (error) throw error;
      return response?.data;
    },
    onSuccess: () => {
      toast.success("Task updated successfully!");
      navigate("/tasks");
    },
    onError: () => toast.error("Failed to update task!"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateTaskMutation.mutate();
  };

  if (taskLoading) return <p>Loading task...</p>;

  return (
    <>
      <Navbar />
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-lg p-6 w-96"
        >
          <h1 className="text-2xl font-bold mb-4 text-center">Edit Task</h1>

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
            disabled={updateTaskMutation.isPending}
            className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
          >
            {updateTaskMutation.isPending ? "Saving..." : "Update Task"}
          </button>
        </form>
      </div>
    </>
  );
};

export default TaskEdit;
