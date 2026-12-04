
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Period = "7 days" | "30 days" | "90 days";
type Metric = "Revenue" | "Orders" | "Customers";

const chartData: Record<Period, { label: string; revenue: number; orders: number; customers: number }[]> = {
  "7 days": [
    { label: "Mon", revenue: 420, orders: 32, customers: 24 },
    { label: "Tue", revenue: 580, orders: 45, customers: 35 },
    { label: "Wed", revenue: 490, orders: 38, customers: 29 },
    { label: "Thu", revenue: 760, orders: 59, customers: 46 },
    { label: "Fri", revenue: 650, orders: 51, customers: 39 },
    { label: "Sat", revenue: 890, orders: 70, customers: 55 },
    { label: "Sun", revenue: 720, orders: 56, customers: 43 },
  ],
  "30 days": [
    { label: "Week 1", revenue: 1800, orders: 140, customers: 105 },
    { label: "Week 2", revenue: 2400, orders: 185, customers: 142 },
    { label: "Week 3", revenue: 2100, orders: 163, customers: 128 },
    { label: "Week 4", revenue: 3100, orders: 240, customers: 190 },
  ],
  "90 days": [
    { label: "Month 1", revenue: 6200, orders: 480, customers: 360 },
    { label: "Month 2", revenue: 7800, orders: 610, customers: 470 },
    { label: "Month 3", revenue: 9400, orders: 735, customers: 570 },
  ],
};

const transactions = [
  { id: "#TR-2048", customer: "Olivia Martin", date: "Dec 03, 2026", amount: 245, status: "Completed" },
  { id: "#TR-2047", customer: "James Wilson", date: "Dec 02, 2026", amount: 180, status: "Pending" },
  { id: "#TR-2046", customer: "Sophia Brown", date: "Dec 02, 2026", amount: 320, status: "Completed" },
  { id: "#TR-2045", customer: "Noah Davis", date: "Dec 01, 2026", amount: 95, status: "Cancelled" },
  { id: "#TR-2044", customer: "Emma Taylor", date: "Dec 01, 2026", amount: 410, status: "Completed" },
];

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-US").format(value);

export default function DashboardPage() {
  const [period, setPeriod] = useState<Period>("30 days");
  const [metric, setMetric] = useState<Metric>("Revenue");
  const [activeNav, setActiveNav] = useState("Overview");

  const data = chartData[period];

  const chartValues = useMemo(
    () =>
      data.map((item) => ({
        label: item.label,
        value:
          metric === "Revenue"
            ? item.revenue
            : metric === "Orders"
              ? item.orders
              : item.customers,
      })),
    [data, metric]
  );

  const maxValue = Math.max(...chartValues.map((item) => item.value));

  const total = chartValues.reduce((sum, item) => sum + item.value, 0);

  const metricLabel =
    metric === "Revenue"
      ? "Illustrative revenue"
      : metric === "Orders"
        ? "Illustrative orders"
        : "Illustrative customers";

  return (
    <main className="min-h-screen bg-[#f5f7fb] text-[#172033]">
      <div className="flex min-h-screen flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="flex w-full flex-col bg-[#111b32] px-5 py-6 text-white lg:min-h-screen lg:w-[250px] lg:px-6">
          <Link href="/projects" className="mb-9 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-lg font-bold text-[#111b32]">
              P
            </div>
            <div>
              <p className="text-lg font-bold tracking-wide">Pulse</p>
              <p className="text-xs text-slate-400">Analytics Dashboard</p>
            </div>
          </Link>

          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Workspace
          </p>

          <nav className="flex flex-wrap gap-2 lg:flex-col">
            {["Overview", "Analytics", "Transactions", "Customers", "Settings"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => setActiveNav(item)}
                  className={`rounded-xl px-4 py-3 text-left text-sm transition ${
                    activeNav === item
                      ? "bg-cyan-400 font-semibold text-[#111b32]"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              )
            )}
          </nav>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 lg:mt-auto">
            <p className="text-sm font-semibold">Portfolio demonstration</p>
            <p className="mt-2 text-xs leading-5 text-slate-400">
              This dashboard uses illustrative data to demonstrate interface
              design and front-end interactions.
            </p>
          </div>
        </aside>

        {/* Main content */}
        <section className="min-w-0 flex-1 px-5 py-7 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <Link
                  href="/projects"
                  className="mb-3 inline-flex text-sm text-slate-500 transition hover:text-cyan-700"
                >
                  ← Back to portfolio projects
                </Link>
                <p className="text-sm font-medium text-cyan-700">
                  BUSINESS OVERVIEW
                </p>
                <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
                  Dashboard overview
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                  A visual summary of business performance.
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-50 font-bold text-cyan-700">
                  TB
                </div>
                <div>
                  <p className="text-sm font-semibold">Demo Workspace</p>
                  <p className="text-xs text-slate-500">Portfolio preview</p>
                </div>
              </div>
            </div>

            {/* Demo notice */}
            <div className="mb-6 rounded-xl border border-cyan-200 bg-cyan-50 px-4 py-3 text-sm text-cyan-900">
              <strong>Demo data:</strong> All figures, customer names, and
              transactions on this page are illustrative sample content.
            </div>

            {/* KPI cards */}
            <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: "Total revenue",
                  value: "$24,580",
                  change: "+12.8%",
                  note: "Illustrative figure",
                },
                {
                  title: "Total orders",
                  value: "1,248",
                  change: "+8.2%",
                  note: "Illustrative figure",
                },
                {
                  title: "Customers",
                  value: "856",
                  change: "+6.4%",
                  note: "Illustrative figure",
                },
                {
                  title: "Conversion rate",
                  value: "3.62%",
                  change: "+1.2%",
                  note: "Illustrative figure",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
                >
                  <p className="text-sm text-slate-500">{card.title}</p>
                  <div className="mt-4 flex items-end justify-between gap-2">
                    <p className="text-2xl font-bold tracking-tight">
                      {card.value}
                    </p>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      {card.change}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-slate-400">{card.note}</p>
                </div>
              ))}
            </div>

            {/* Chart section */}
            <div className="mb-8 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-bold">Performance analytics</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Explore the sample performance data.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(["7 days", "30 days", "90 days"] as Period[]).map(
                    (option) => (
                      <button
                        key={option}
                        onClick={() => setPeriod(option)}
                        className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                          period === option
                            ? "bg-[#111b32] text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {option}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="mb-6 flex flex-wrap gap-2">
                {(["Revenue", "Orders", "Customers"] as Metric[]).map(
                  (option) => (
                    <button
                      key={option}
                      onClick={() => setMetric(option)}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                        metric === option
                          ? "border-cyan-600 bg-cyan-50 text-cyan-800"
                          : "border-slate-200 text-slate-500 hover:border-slate-400"
                      }`}
                    >
                      {option}
                    </button>
                  )
                )}
              </div>

              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold">{metricLabel}</p>
                <p className="text-sm font-bold text-cyan-700">
                  {metric === "Revenue" ? "$" : ""}
                  {formatNumber(total)}
                </p>
              </div>

              <div className="flex h-[250px] items-end gap-3 border-b border-l border-slate-200 px-2 pb-0 pt-5 sm:gap-6 sm:px-5">
                {chartValues.map((item) => {
                  const height = Math.max((item.value / maxValue) * 100, 5);

                  return (
                    <div
                      key={item.label}
                      className="flex h-full min-w-0 flex-1 flex-col items-center justify-end"
                    >
                      <span className="mb-2 text-[10px] font-medium text-slate-500 sm:text-xs">
                        {metric === "Revenue" ? "$" : ""}
                        {formatNumber(item.value)}
                      </span>
                      <div
                        className="w-full max-w-[65px] rounded-t-lg bg-gradient-to-t from-cyan-700 to-cyan-400 transition-all duration-300"
                        style={{ height: `${height}%` }}
                        title={`${item.label}: ${item.value}`}
                      />
                      <span className="mt-3 h-8 text-center text-[10px] text-slate-500 sm:text-xs">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Transactions */}
            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="flex flex-col justify-between gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:p-7">
                <div>
                  <h2 className="text-lg font-bold">Recent transactions</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Example transaction records for the demo.
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-400">
                  SAMPLE RECORDS
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Transaction</th>
                      <th className="px-6 py-4 font-semibold">Customer</th>
                      <th className="px-6 py-4 font-semibold">Date</th>
                      <th className="px-6 py-4 font-semibold">Amount</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((transaction) => (
                      <tr
                        key={transaction.id}
                        className="border-t border-slate-100"
                      >
                        <td className="px-6 py-4 font-semibold text-slate-700">
                          {transaction.id}
                        </td>
                        <td className="px-6 py-4 text-slate-600">
                          {transaction.customer}
                        </td>
                        <td className="px-6 py-4 text-slate-500">
                          {transaction.date}
                        </td>
                        <td className="px-6 py-4 font-semibold">
                          ${transaction.amount.toFixed(2)}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              transaction.status === "Completed"
                                ? "bg-emerald-50 text-emerald-700"
                                : transaction.status === "Pending"
                                  ? "bg-amber-50 text-amber-700"
                                  : "bg-red-50 text-red-700"
                            }`}
                          >
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400 sm:flex-row">
              <p>Pulse Analytics — Front-end portfolio demonstration</p>
              <p>Designed and developed as a sample project</p>
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}
