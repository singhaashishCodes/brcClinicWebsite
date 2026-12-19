"use client";

import { useEffect, useState } from "react";
import AdminDataTable, { AdminColumn } from "./AdminDataTable";
import {
  AdminIdentity,
  AdminRecord,
  AdminSection,
  getAdminPage,
  logoutAdmin,
} from "../lib/adminApi";

interface AdminDashboardProps {
  admin: AdminIdentity;
  onLogout: () => void;
}

const PAGE_SIZE = 10;

const sectionLabels: Record<AdminSection, string> = {
  contact: "Contact us",
  appointment: "Appointments",
  payment: "Payments",
};

function formatDate(value: unknown): string {
  if (typeof value !== "string") return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      });
}

function formatPaymentHealthInfo(value: unknown): string {
  if (typeof value !== "object" || value === null) return "—";
  const healthInfo = value as Record<string, unknown>;
  const details = [
    healthInfo.age ? `Age: ${healthInfo.age}` : "",
    healthInfo.gender ? `Gender: ${healthInfo.gender}` : "",
    healthInfo.bodyWeight ? `Weight: ${healthInfo.bodyWeight} kg` : "",
    healthInfo.healthConcern
      ? `Concern: ${healthInfo.healthConcern}`
      : "",
  ].filter(Boolean);

  return details.length ? details.join("\n") : "—";
}

const columns: Record<AdminSection, AdminColumn[]> = {
  contact: [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "message", label: "Message" },
    { key: "status", label: "Status" },
    {
      key: "createdAt",
      label: "Submitted",
      render: (row) => formatDate(row.createdAt),
    },
  ],
  appointment: [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "symptoms", label: "Health concern" },
    {
      key: "bodyWeight",
      label: "Weight",
      render: (row) =>
        row.bodyWeight ? `${row.bodyWeight} kg` : "—",
    },
    { key: "status", label: "Status" },
    {
      key: "createdAt",
      label: "Submitted",
      render: (row) => formatDate(row.createdAt),
    },
  ],
  payment: [
    { key: "patientName", label: "Patient" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email" },
    { key: "shippingAddress", label: "Delivery address" },
    { key: "planName", label: "Plan" },
    {
      key: "amount",
      label: "Amount",
      render: (row) =>
        typeof row.amount === "number"
          ? new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0,
            }).format(row.amount)
          : "—",
    },
    { key: "paymentStatus", label: "Payment status" },
    {
      key: "healthInfo",
      label: "Health details",
      render: (row) => formatPaymentHealthInfo(row.healthInfo),
    },
    {
      key: "createdAt",
      label: "Created",
      render: (row) => formatDate(row.createdAt),
    },
  ],
};

export default function AdminDashboard({
  admin,
  onLogout,
}: AdminDashboardProps) {
  const [section, setSection] = useState<AdminSection>("contact");
  const [rows, setRows] = useState<AdminRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    getAdminPage(section, page, PAGE_SIZE, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return;
        setRows(result.rows);
        setTotal(result.total);
      })
      .catch((requestError: unknown) => {
        if (controller.signal.aborted) return;
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load records."
        );
        setRows([]);
        setTotal(0);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [section, page, refreshKey]);

  const selectSection = (nextSection: AdminSection) => {
    setLoading(true);
    setError("");
    setSection(nextSection);
    setPage(1);
  };

  const changePage = (nextPage: number) => {
    setLoading(true);
    setError("");
    setPage(nextPage);
  };

  const refresh = () => {
    setLoading(true);
    setError("");
    setRefreshKey((key) => key + 1);
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    setError("");
    try {
      await logoutAdmin();
      onLogout();
    } catch (logoutError) {
      setError(
        logoutError instanceof Error
          ? logoutError.message
          : "Unable to sign out."
      );
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-700">
              Clinic administration
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[#102D50] md:text-4xl">
              Admin dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Signed in as {admin.name} · {admin.email}
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
          >
            {loggingOut ? "Signing out..." : "Sign out"}
          </button>
        </header>

        <nav
          aria-label="Admin data sections"
          className="mt-8 flex flex-wrap gap-2 border-b border-slate-200"
        >
          {(Object.keys(sectionLabels) as AdminSection[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => selectSection(key)}
              aria-current={section === key ? "page" : undefined}
              className={`rounded-t-xl px-5 py-3 text-sm font-bold transition ${
                section === key
                  ? "bg-[#102D50] text-white"
                  : "text-slate-600 hover:bg-white hover:text-[#102D50]"
              }`}
            >
              {sectionLabels[key]}
            </button>
          ))}
        </nav>

        <section className="mt-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-[#102D50]">
                {sectionLabels[section]}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {total} {total === 1 ? "record" : "records"}
              </p>
            </div>
            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
            >
              Refresh
            </button>
          </div>

          <AdminDataTable
            columns={columns[section]}
            rows={rows}
            loading={loading}
            error={error}
            page={page}
            total={total}
            limit={PAGE_SIZE}
            onPageChange={changePage}
            onRetry={refresh}
          />
        </section>
      </div>
    </main>
  );
}
