import { redirect } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { AdminProvider } from "@/components/admin/AdminContext";
import { getSessionUser, isObjectId } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { UserModel } from "@/models/User";
import type { SessionUser } from "@/types";

export const metadata = {
  title: "Admin Panel",
  robots: { index: false, follow: false },
};

/**
 * The session token only proves who signed in; name, role and avatar are read fresh from the
 * database so profile edits, role changes and deactivations take effect immediately.
 */
async function currentUser(): Promise<SessionUser | null> {
  const session = await getSessionUser();
  if (!session) return null;
  await connectDB();
  const doc =
    (isObjectId(session.id) ? await UserModel.findById(session.id).lean() : null) ??
    (await UserModel.findOne({ email: session.email }).lean());
  if (!doc || doc.status !== "active") return null;
  return { id: String(doc._id), name: doc.name, email: doc.email, role: doc.role, avatar: doc.avatar };
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  if (!user) redirect("/login?next=/admin");

  return (
    <AdminProvider user={user}>
      <div className="flex h-screen overflow-hidden bg-[#0F172A]" style={{ fontFamily: "var(--font-dm)" }}>
        <AdminSidebar />
        <div className="flex-1 flex flex-col h-screen overflow-y-auto bg-[#F1F5F9]">{children}</div>
      </div>
    </AdminProvider>
  );
}
