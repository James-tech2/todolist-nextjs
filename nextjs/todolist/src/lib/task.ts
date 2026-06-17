export type Task = {
  id: number;
  title: string;
};

export type TaskGroup = {
  done: Task[];
  todo: Task[];
};

export const TASKS: Record<string, TaskGroup> = {
  dashboard: {
    done: [
      { id: 1, title: "Review today tasks" },
      { id: 2, title: "Plan week" },
    ],
    todo: [{ id: 3, title: "Check monthly goals" }],
  },

  daily: {
    done: [
      { id: 1, title: "Drink water" },
      { id: 2, title: "Walk 30 minutes" },
    ],
    todo: [
      { id: 3, title: "Email follow-ups" },
      { id: 4, title: "Read a book" },
    ],
  },

  weekly: {
    done: [{ id: 1, title: "Grocery shopping" }],
    todo: [{ id: 2, title: "Write weekly report" }],
  },

  monthly: {
    done: [{ id: 1, title: "Budget review" }],
    todo: [{ id: 2, title: "Clean workspace" }],
  },
};