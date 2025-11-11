import { useState } from "react";
import type { AxiosRequestConfig } from "axios";
import type { AxiosResponse } from "axios";
import axiosInstance from "../services/axiosInstance";

interface ApiResponse {
  success?: boolean;
  response: AxiosResponse | null;
  error: any;
}

const useApi = (type: string, skipAuth = false) => {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const request = async (
    url: string,
    payload?: any,
    header?: AxiosRequestConfig
  ): Promise<ApiResponse> => {
    setLoading(true);
    let response: AxiosResponse | undefined;

    const api = skipAuth
      ? axiosInstance.baseInstance()
      : axiosInstance.authInstance();
    const mApi = axiosInstance.multipartInstance();

    try {
      switch (type) {
        case "post":
          response = await api.post(url, payload, header);
          break;
        case "put":
          response = await api.put(url, payload, header);
          break;
        case "patch":
          response = await api.patch(url, payload, header);
          break;
        case "delete":
          response = await api.delete(url);
          break;
        case "mPost":
          response = await mApi.post(url, payload, header);
          break;
        default:
          response = await api.get(url);
          break;
      }

      if (response) {
        setData(response.data);
        setError(!response.status.toString().startsWith("2"));
        return { response, error: null };
      }
      throw new Error("Response undefined");
    } catch (err) {
      setError(true);
      setData(null);
      return { response: null, error: err };
    } finally {
      setLoading(false);
    }
  };

  return { data, error, loading, request };
};

export default useApi;
