import { redirect } from "next/navigation";
import Link from "next/link";
import { requireAdmin } from "../../lib/auth";
import { prisma } from "../../lib/prisma";
import AdminUserTable from "./AdminUserTable";

export default async function AdminPage() {
  // Require admin access
  let adminUser;
  try {
    adminUser = await requireAdmin();
  } catch (error) {
    redirect("/login");
  }

  // Fetch all users
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      email: true,
      role: true,
      deactivated: true,
      createdAt: true,
    },
  });

  return (
    <main className="flex min-h-screen items-start justify-center px-4 py-8">
      <div className="w-full max-w-4xl rounded-2xl bg-slate-900/60 p-8 shadow-xl shadow-black/40 border border-slate-800">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Admin Area</h1>
            <p className="text-sm text-slate-400">
              Manage users and their roles
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/dashboard"
              className="inline-flex h-9 items-center justify-center rounded-md border border-slate-700 bg-slate-900 px-4 text-sm font-medium text-slate-100 hover:bg-slate-800 transition"
            >
              Dashboard
            </Link>
            <Link
              href="/"
              className="inline-flex h-9 items-center justify-center rounded-md border border-slate-700 bg-slate-900 px-4 text-sm font-medium text-slate-100 hover:bg-slate-800 transition"
            >
              Home
            </Link>
          </div>
        </div>

        <AdminUserTable users={users} />
      </div>
    </main>
  );
}
