import AdminSidebar from "@/components/admin/AdminSidebar";

export const metadata = {
  title: "Admin Panel | The Bengal Eye",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#0F172A]">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-h-screen overflow-auto bg-[#F1F5F9]">
        {children}
      </div>
    </div>
  );
}
