import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import useApi from "../../hooks/useApi";
import { endpoints } from "../../services/apiEndpoints";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ✅ Use your existing custom hook
  const { request } = useApi("post"); // choose the correct port (5000 backend)

  // ✅ Wrap your `useApi` call in React Query
  const loginMutation = useMutation({
    mutationFn: async () => {
      const { response, error } = await request(endpoints.AUTH.LOGIN, {
        email,
        password,
      });

      if (error) {
        throw error;
      }

      return response?.data;
    },

    onSuccess: (data) => {
      toast.success("Login Successful!");

      // ✅ Store token and user info
      localStorage.setItem("authToken", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/dashboard");
    },

    onError: (error: any) => {
      const msg =
        error.response?.data?.message || "Invalid credentials. Please try again.";
      toast.error(msg);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate();
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 w-96"
      >
        <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>

        <input
          type="email"
          className="border w-full p-2 mb-3 rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          className="border w-full p-2 mb-3 rounded"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loginMutation.isPending}
          className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loginMutation.isPending ? "Loading..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
