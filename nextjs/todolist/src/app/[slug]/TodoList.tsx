"use client";

import { useState } from "react";
import { TASKS } from "@/lib/task";

type Props = {
  slug: string;
};

export default function TodoList({ slug }: Props) {
  const initialData = TASKS[slug];

  const [todo, setTodo] = useState(initialData.todo);
  const [done, setDone] = useState(initialData.done);

  const [showDone, setShowDone] = useState(false);
  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");

  const tasks = showDone ? done : todo;

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()),
  );

  function addTodo() {
    if (!title.trim()) return;

    setTodo((prev) => [
      ...prev,
      {
        id: Date.now(),
        title,
      },
    ]);

    setTitle("");
    setOpen(false);
  }

  function toggleTask(id: number) {
    if (showDone) {
      const task = done.find((t) => t.id === id);
      if (!task) return;

      setDone(done.filter((t) => t.id !== id));
      setTodo([...todo, task]);
    } else {
      const task = todo.find((t) => t.id === id);
      if (!task) return;

      setTodo(todo.filter((t) => t.id !== id));
      setDone([...done, task]);
    }
  }

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold capitalize">{slug}</h1>

          <div className="flex gap-2">
            <button
              onClick={() => setShowDone(!showDone)}
              className="rounded-lg bg-gray-700 px-4 py-2 text-white"
            >
              {showDone ? "Show Todo" : "Show Done"}
            </button>

            <button
              onClick={() => setOpen(true)}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              + Add Todo
            </button>
          </div>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-gray-300 bg-white p-3 shadow-sm focus:border-blue-500 focus:outline-none"
        />

        {/* Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="rounded-2xl bg-white p-5 shadow transition hover:shadow-lg"
            >
              <h3 className="mb-4 text-lg font-medium">{task.title}</h3>

              <button
                onClick={() => toggleTask(task.id)}
                className={`rounded-lg px-4 py-2 text-white ${
                  showDone
                    ? "bg-orange-500 hover:bg-orange-600"
                    : "bg-green-500 hover:bg-green-600"
                }`}
              >
                {showDone ? "Move to Todo" : "Mark Done"}
              </button>
            </div>
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <div className="rounded-xl bg-gray-100 p-6 text-center text-gray-500">
            No tasks found.
          </div>
        )}
      </div>

      {/* Dialog */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="mb-4 text-xl font-bold">Add Todo</h2>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title..."
              className="w-full rounded-lg border p-3"
            />

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg border px-4 py-2"
              >
                Cancel
              </button>

              <button
                onClick={addTodo}
                className="rounded-lg bg-blue-600 px-4 py-2 text-white"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
