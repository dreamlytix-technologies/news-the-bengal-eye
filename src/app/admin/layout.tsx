import AdminSidebar from "@/components/admin/AdminSidebar";

export const metadata = {
  title: "Admin Panel | The Bengal Eye",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#0F172A]" style={{ fontFamily: "var(--font-dm)" }}>
      <AdminSidebar />
      <div className="flex-1 flex flex-col h-screen overflow-y-auto bg-[#F1F5F9]">
        {children}
      </div>
    </div>
  );
}
