"use client";

import { useEffect, useState } from "react";
import AdminDashboard from "./components/AdminDashboard";
import AdminLoginForm from "./components/AdminLoginForm";
import {
  AdminIdentity,
  getAdminProfile,
} from "./lib/adminApi";

export default function AdminPage() {
  const [admin, setAdmin] = useState<AdminIdentity | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [serviceError, setServiceError] = useState("");

  useEffect(() => {
    let active = true;

    getAdminProfile()
      .then((profile) => {
        if (active) setAdmin(profile);
      })
      .catch((error: unknown) => {
        if (!active) return;
        const message =
          error instanceof Error ? error.message : "Unable to check session.";

        if (
          !message.includes("Not authorized") &&
          !message.includes("Invalid or expired token") &&
          !message.includes("Admin account not found")
        ) {
          setServiceError(message);
        }
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (checkingSession) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50">
        <p className="text-sm font-semibold text-slate-500">
          Checking admin session...
        </p>
      </main>
    );
  }

  if (!admin) {
    return (
      <AdminLoginForm
        onLogin={setAdmin}
        serviceError={serviceError}
      />
    );
  }

  return (
    <AdminDashboard
      admin={admin}
      onLogout={() => {
        setAdmin(null);
        setServiceError("");
      }}
    />
  );
}
