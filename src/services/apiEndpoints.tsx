export const endpoints = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
  },
  TASKS: {
    BASE: "/tasks",
    All:'/tasks/all',
    MY: "/tasks/my",
  },
   USERS: {
    NON_ADMINS: "/users/non-admins", // ✅ new endpoint
  },
};
