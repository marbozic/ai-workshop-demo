import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900/60 p-8 shadow-xl shadow-black/40 border border-slate-800">
        <h1 className="text-2xl font-semibold tracking-tight mb-6">
          AI Workshop Demo
        </h1>
        <p className="text-sm text-slate-300 mb-6">
          Small full-stack app with auth, roles, and an admin dashboard.
        </p>
        <div className="flex flex-col gap-3">
          <Link
            href="/signup"
            className="inline-flex h-10 items-center justify-center rounded-md bg-sky-500 text-sm font-medium text-white shadow hover:bg-sky-400 transition"
          >
            Sign up
          </Link>
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-md border border-slate-700 bg-slate-900 text-sm font-medium text-slate-100 hover:bg-slate-800 transition"
          >
            Log in
          </Link>
          <div className="h-px bg-slate-800 my-2" />
          <div className="flex gap-3 text-xs text-slate-400">
            <Link href="/dashboard" className="underline hover:text-slate-200">
              Dashboard
            </Link>
            <Link href="/admin" className="underline hover:text-slate-200">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
