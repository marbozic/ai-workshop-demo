"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  email: string;
  role: "USER" | "ADMIN";
  deactivated: boolean;
  createdAt: Date;
}

interface AdminUserTableProps {
  users: User[];
}

export default function AdminUserTable({ users: initialUsers }: AdminUserTableProps) {
  const router = useRouter();
  const [users, setUsers] = useState(initialUsers);
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState("");

  const updateUser = async (userId: string, updates: { role?: "USER" | "ADMIN"; deactivated?: boolean }) => {
    setLoading(userId);
    setError("");

    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Update failed");
        return;
      }

      // Update local state
      setUsers((prev) =>
        prev.map((user) =>
          user.id === userId
            ? { ...user, ...data.user }
            : user
        )
      );

      // Refresh the page to get updated data
      router.refresh();
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(null);
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-4">
      {error && (
        <div className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-md p-3">
          {error}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">
                Email
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">
                Role
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">
                Status
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">
                Created
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b border-slate-800 hover:bg-slate-800/30"
              >
                <td className="py-3 px-4 text-sm text-slate-200">
                  {user.email}
                </td>
                <td className="py-3 px-4">
                  <select
                    value={user.role}
                    onChange={(e) =>
                      updateUser(user.id, {
                        role: e.target.value as "USER" | "ADMIN",
                      })
                    }
                    disabled={loading === user.id}
                    className="px-2 py-1 rounded-md bg-slate-800 border border-slate-700 text-slate-100 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-sky-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="USER">USER</option>
                    <option value="ADMIN">ADMIN</option>
                  </select>
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${
                      user.deactivated
                        ? "bg-red-500/20 text-red-400 border border-red-500/30"
                        : "bg-green-500/20 text-green-400 border border-green-500/30"
                    }`}
                  >
                    {user.deactivated ? "Deactivated" : "Active"}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm text-slate-400">
                  {formatDate(user.createdAt)}
                </td>
                <td className="py-3 px-4">
                  <button
                    onClick={() =>
                      updateUser(user.id, {
                        deactivated: !user.deactivated,
                      })
                    }
                    disabled={loading === user.id}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                      user.deactivated
                        ? "bg-green-600 hover:bg-green-500 text-white"
                        : "bg-red-600 hover:bg-red-500 text-white"
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {loading === user.id
                      ? "Updating..."
                      : user.deactivated
                      ? "Activate"
                      : "Deactivate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <div className="text-center py-8 text-slate-400 text-sm">
            No users found
          </div>
        )}
      </div>
    </div>
  );
}

