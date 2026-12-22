"use client";
import React, { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setStatus("Passwords do not match.");
      return;
    }

    setLoading(true);
    setStatus("");
    try {
      const res = await fetch("/api/admin/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("Password reset successful! Redirecting to login...");
        setTimeout(() => router.push("/admin"), 1500);
      } else {
        setStatus(data.error || "Failed to reset password.");
      }
    } catch {
      setStatus("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="section-box w-full max-w-md p-8">
        <h1 className="text-2xl font-bold text-[rgb(var(--primary-color))] mb-6 text-center">
          Reset Admin Password
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            className="w-full px-4 py-2.5 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
          />
          <input
            type="password"
            placeholder="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="w-full px-4 py-2.5 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-full hover:brightness-110 disabled:opacity-50"
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
          {status && <p className="text-sm text-center text-purple-200 mt-2">{status}</p>}
        </form>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-purple-100">
          Loading...
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
}
