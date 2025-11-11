import type { AxiosResponse } from "axios";

export interface ApiResponse {
  response: AxiosResponse | null;
  error: any;
}
