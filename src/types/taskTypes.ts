export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: "Pending" | "In Progress" | "Completed";
  assignedTo?: string;
  createdAt: string;
}
