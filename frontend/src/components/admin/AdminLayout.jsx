import AdminSidebar from "./AdminSidebar";

function AdminLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-[#F8FAF7]">
      <AdminSidebar />

      <main className="flex-1 min-w-0 p-8">
        {children}
      </main>
    </div>
  );
}

export default AdminLayout;