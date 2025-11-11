import React from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import useApi from "../../hooks/useApi";
import { endpoints } from "../../services/apiEndpoints";
import Navbar from "../../components/Navbar";
import { useUser } from "../../context/AuthContext";

const TasksList: React.FC = () => {
  const navigate = useNavigate();
  const { request: getTasks } = useApi("get");
  const { request: deleteTask } = useApi("delete");

  const {user}=useUser()
  const isAdmin = user.role === "admin";
  const endpoint = isAdmin ? endpoints.TASKS.All : endpoints.TASKS.MY;

  // ✅ Fetch tasks
  const {
    data: tasks,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["tasks", endpoint],
    queryFn: async () => {
      const { response } = await getTasks(endpoint);
      return response?.data || [];
    },
  });

  // ✅ Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await deleteTask(`${endpoints.TASKS.BASE}/${id}`);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Task deleted!");
      refetch();
    },
    onError: () => toast.error("Failed to delete task"),
  });

  return (
    <>
      <Navbar />
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-semibold">My Tasks</h1>
          <button
            onClick={() => navigate("/tasks/create")}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            + Create Task
          </button>
        </div>

        {isLoading && <p>Loading...</p>}

        {tasks?.length>0?<div className="grid gap-4">
          {tasks?.map((task: any) => (
            <div key={task._id} className="border p-4 rounded-lg bg-white shadow-sm">
              <h2 className="text-lg font-bold">{task.title}</h2>
              <p className="text-gray-600">{task.description}</p>
              <p className="text-sm mt-1 text-blue-500">Status: {task.status}</p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => navigate(`/tasks/edit/${task._id}`)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteMutation.mutate(task._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>:
        
        <p>No tasks found.</p>}
      </div>
    </>
  );
};

export default TasksList;
