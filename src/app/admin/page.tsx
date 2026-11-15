import type { Metadata } from "next";
import { Suspense } from "react";
import { getRole } from "@/lib/session";
import { getLatestSettingsFresh } from "@/lib/settings";
import { usingBlob } from "@/lib/storage";
import LoginForm from "./LoginForm";
import AdminApp from "./AdminApp";

export const metadata: Metadata = { title: "Site portal", robots: { index: false, follow: false } };

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="p-8 text-sm text-neutral-500">Loading portal…</p>}>
      <AdminGate />
    </Suspense>
  );
}

async function AdminGate() {
  const role = await getRole();
  if (!role) return <LoginForm />;
  const settings = await getLatestSettingsFresh();
  const storageWarning = !usingBlob() && Boolean(process.env.VERCEL);
  return <AdminApp initial={settings} role={role} storageWarning={storageWarning} />;
}
