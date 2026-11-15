"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction } from "./actions";

export default function LoginForm() {
  const [error, action, pending] = useActionState(loginAction, null);
  return (
    <main className="min-h-screen bg-neutral-100 flex items-center justify-center p-6 font-sans">
      <form action={action} className="w-full max-w-sm bg-white rounded-2xl shadow-sm p-8 space-y-5">
        <div>
          <h1 className="text-xl font-semibold text-neutral-900">Alex Barragan Homes</h1>
          <p className="text-sm text-neutral-500 mt-1">Site portal — sign in to edit the website.</p>
        </div>
        <label className="block">
          <span className="text-sm font-medium text-neutral-700">Password</span>
          <input
            name="password"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
          />
        </label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          disabled={pending}
          className="w-full rounded-lg bg-neutral-900 text-white py-2.5 font-medium disabled:opacity-60"
        >
          {pending ? "Signing in…" : "Sign in"}
        </button>
        <p className="text-xs text-neutral-400 text-center"><Link href="/" className="underline">← Back to the site</Link></p>
      </form>
    </main>
  );
}
