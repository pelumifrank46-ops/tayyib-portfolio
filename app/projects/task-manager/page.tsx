
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Task = {
  id: number;
  title: string;
  category: string;
  completed: boolean;
  createdAt: string;
};

type Filter = "All" | "Active" | "Completed";

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Prepare project presentation",
    category: "Work",
    completed: true,
    createdAt: "Today",
  },
  {
    id: 2,
    title: "Review website design",
    category: "Design",
    completed: false,
    createdAt: "Today",
  },
  {
    id: 3,
    title: "Update project documentation",
    category: "Work",
    completed: false,
    createdAt: "Today",
  },
  {
    id: 4,
    title: "Plan weekly goals",
    category: "Personal",
    completed: true,
    createdAt: "Yesterday",
  },
];

export default function TaskManagerPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filter, setFilter] = useState<Filter>("All");
  const [newTask, setNewTask] = useState("");
  const [category, setCategory] = useState("Work");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem("pulse-task-manager");

      if (savedTasks) {
        const parsedTasks = JSON.parse(savedTasks);

        if (Array.isArray(parsedTasks)) {
  // eslint-disable-next-line react-hooks/set-state-in-effect
  setTasks(parsedTasks);
        }
      }
    } catch {
      // Keep the example tasks if saved browser data cannot be read.
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem("pulse-task-manager", JSON.stringify(tasks));
    }
  }, [tasks, hydrated]);

  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;
  const progress =
    tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const filteredTasks = useMemo(() => {
    if (filter === "Active") {
      return tasks.filter((task) => !task.completed);
    }

    if (filter === "Completed") {
      return tasks.filter((task) => task.completed);
    }

    return tasks;
  }, [tasks, filter]);

  function addTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTask = newTask.trim();

    if (!trimmedTask) return;

    const task: Task = {
      id: Date.now(),
      title: trimmedTask,
      category,
      completed: false,
      createdAt: "Just now",
    };

    setTasks((currentTasks) => [task, ...currentTasks]);
    setNewTask("");
  }

  function toggleTask(id: number) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(id: number) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id)
    );
  }

  function clearCompleted() {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => !task.completed)
    );
  }

  return (
    <main className="min-h-screen bg-[#f4f6fb] text-[#182238]">
      <div className="mx-auto max-w-[1200px] px-5 py-8 sm:px-8 lg:py-12">
        {/* Header */}
        <header className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/projects"
              className="mb-4 inline-flex text-sm text-slate-500 transition hover:text-violet-700"
            >
              ← Back to portfolio projects
            </Link>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-xl font-bold text-white shadow-lg shadow-violet-200">
                T
              </div>
              <div>
                <p className="text-xl font-bold">TaskFlow</p>
                <p className="text-xs text-slate-500">
                  Personal productivity workspace
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-violet-100 bg-violet-50 px-4 py-3 text-sm text-violet-800">
            <strong>Portfolio demonstration</strong>
            <p className="mt-1 text-xs text-violet-600">
              Sample tasks and browser-based storage
            </p>
          </div>
        </header>

        {/* Welcome */}
        <section className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet-600">
            Your workspace
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Manage your tasks.
            <br className="hidden sm:block" /> Make progress every day.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
            Organise your activities, keep track of priorities, and stay
            focused on what matters.
          </p>
        </section>

        {/* Summary cards */}
        <section className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total tasks</p>
            <p className="mt-3 text-3xl font-bold">{tasks.length}</p>
            <p className="mt-2 text-xs text-slate-400">All your activities</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">In progress</p>
            <p className="mt-3 text-3xl font-bold text-amber-600">
              {activeCount}
            </p>
            <p className="mt-2 text-xs text-slate-400">Tasks to complete</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Completed</p>
            <p className="mt-3 text-3xl font-bold text-emerald-600">
              {completedCount}
            </p>
            <p className="mt-2 text-xs text-slate-400">Tasks finished</p>
          </div>
        </section>

        {/* Main workspace */}
        <section className="grid items-start gap-6 lg:grid-cols-[1fr_300px]">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-bold">My tasks</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Add and organise your daily activities.
                </p>
              </div>

              <button
                onClick={clearCompleted}
                disabled={completedCount === 0}
                className="text-left text-xs font-semibold text-slate-500 transition hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40 sm:text-right"
              >
                Clear completed
              </button>
            </div>

            {/* Add task form */}
            <form onSubmit={addTask} className="mb-7">
              <label
                htmlFor="task-title"
                className="mb-2 block text-sm font-semibold"
              >
                Create a new task
              </label>

              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="task-title"
                  type="text"
                  value={newTask}
                  onChange={(event) => setNewTask(event.target.value)}
                  placeholder="What do you need to get done?"
                  maxLength={100}
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-100"
                />

                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  aria-label="Task category"
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500"
                >
                  <option value="Work">Work</option>
                  <option value="Personal">Personal</option>
                  <option value="Design">Design</option>
                  <option value="Learning">Learning</option>
                </select>

                <button
                  type="submit"
                  disabled={!newTask.trim()}
                  className="rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  + Add task
                </button>
              </div>
            </form>

            {/* Filters */}
            <div className="mb-5 flex flex-wrap gap-2 border-b border-slate-100 pb-5">
              {(["All", "Active", "Completed"] as Filter[]).map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    filter === item
                      ? "bg-violet-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {item}
                  {item === "All"
                    ? ` (${tasks.length})`
                    : item === "Active"
                      ? ` (${activeCount})`
                      : ` (${completedCount})`}
                </button>
              ))}
            </div>

            {/* Task list */}
            <div className="space-y-3">
              {filteredTasks.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 px-5 py-12 text-center">
                  <div className="mb-3 text-3xl">✓</div>
                  <p className="font-semibold text-slate-700">
                    No tasks found
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Add a new task or select another filter.
                  </p>
                </div>
              ) : (
                filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`flex items-center gap-3 rounded-xl border p-4 transition ${
                      task.completed
                        ? "border-slate-100 bg-slate-50"
                        : "border-slate-200 bg-white hover:border-violet-200"
                    }`}
                  >
                    <button
                      onClick={() => toggleTask(task.id)}
                      aria-label={
                        task.completed
                          ? `Mark ${task.title} as active`
                          : `Complete ${task.title}`
                      }
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
                        task.completed
                          ? "border-emerald-500 bg-emerald-500 text-white"
                          : "border-slate-300 hover:border-violet-500"
                      }`}
                    >
                      {task.completed && (
                        <span className="text-xs font-bold">✓</span>
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`break-words text-sm font-semibold ${
                          task.completed
                            ? "text-slate-400 line-through"
                            : "text-slate-700"
                        }`}
                      >
                        {task.title}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-violet-50 px-2.5 py-1 text-[10px] font-semibold text-violet-700">
                          {task.category}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {task.createdAt}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => deleteTask(task.id)}
                      aria-label={`Delete ${task.title}`}
                      className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Progress panel */}
          <aside className="space-y-5">
            <div className="rounded-2xl bg-[#182238] p-6 text-white shadow-lg">
              <p className="text-sm font-medium text-slate-300">
                Overall progress
              </p>

              <div className="my-6 flex items-center justify-center">
                <div
                  className="flex h-36 w-36 items-center justify-center rounded-full"
                  style={{
                    background: `conic-gradient(#a78bfa ${progress}%, #34405a ${progress}% 100%)`,
                  }}
                >
                  <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#182238]">
                    <span className="text-3xl font-bold">{progress}%</span>
                    <span className="text-[10px] text-slate-400">Completed</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between border-t border-white/10 pt-4 text-sm">
                <span className="text-slate-400">Tasks finished</span>
                <strong>{completedCount} / {tasks.length}</strong>
              </div>

              <div className="mt-3 flex justify-between text-sm">
                <span className="text-slate-400">Still remaining</span>
                <strong>{activeCount}</strong>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="font-bold">Stay organised</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Break large activities into smaller tasks. Complete them one
                at a time and keep your progress moving.
              </p>
              <div className="mt-5 rounded-xl bg-violet-50 p-4">
                <p className="text-sm font-semibold text-violet-800">
                  Small steps matter.
                </p>
                <p className="mt-1 text-xs leading-5 text-violet-600">
                  Every completed task brings you closer to your goals.
                </p>
              </div>
            </div>
          </aside>
        </section>

        {/* Footer */}
        <footer className="mt-10 border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
          TaskFlow — Front-end portfolio demonstration. Tasks are stored
          locally in this browser; no account or backend is connected.
        </footer>
      </div>
    </main>
  );
}
