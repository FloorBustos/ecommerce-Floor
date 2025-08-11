'use client';

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userData } = useAuth();

  return (
    <main className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-pink-100 p-6 border-r border-pink-300">
        <div className="mb-8">
          <h2 className="text-lg font-bold text-pink-700">Dashboard</h2>
          {userData && (
            <div className="mt-4">
              <p className="font-semibold capitalize">{userData.user.name}</p>
              <p className="text-sm text-gray-600">{userData.user.email}</p>
            </div>
          )}
        </div>
        <nav className="flex flex-col gap-3">
          <Link
            href="/dashboard"
            className="text-pink-700 hover:underline"
          >
            Profile
          </Link>
          <Link
            href="/dashboard/orders"
            className="text-pink-700 hover:underline"
          >
            Orders
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <section className="flex-1 p-8">{children}</section>
    </main>
  );
}
