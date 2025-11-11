import axios from "axios";
import type { AxiosInstance } from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

const createInstance = (
  useAuth: boolean,
  contentType: string = "application/json"
): AxiosInstance => {
  const headers: Record<string, string> = {
    "Content-Type": contentType,
    Accept: "application/json",
  };

  const token = localStorage.getItem("authToken");
  if (useAuth && token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  return axios.create({
    baseURL: BASE_URL,
    headers,
  });
};

const baseInstance = () => createInstance(false);
const authInstance = () => createInstance(true);
const multipartInstance = () => createInstance(true, "multipart/form-data");

export default { baseInstance, authInstance, multipartInstance };
