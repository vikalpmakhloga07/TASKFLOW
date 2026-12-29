export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

export type FilterType = "All" | "Active" | "Done";