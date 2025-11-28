import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "../../lib/auth";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-lg rounded-2xl bg-slate-900/60 p-8 shadow-xl shadow-black/40 border border-slate-800">
        <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>

        <div className="space-y-4 mb-6">
          <div className="text-sm text-slate-300">
            <span className="font-medium">Welcome, </span>
            <span className="text-slate-100">{user.email}</span>
          </div>
          <div className="text-sm text-slate-300">
            <span className="font-medium">Role: </span>
            <span className="inline-flex items-center px-2 py-1 rounded-md bg-slate-800 text-slate-100 text-xs font-medium">
              {user.role}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {user.role === "ADMIN" && (
            <Link
              href="/admin"
              className="inline-flex h-10 items-center justify-center rounded-md bg-purple-600 text-sm font-medium text-white shadow hover:bg-purple-500 transition"
            >
              Admin Panel
            </Link>
          )}
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-md border border-slate-700 bg-slate-900 text-sm font-medium text-slate-100 hover:bg-slate-800 transition"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
