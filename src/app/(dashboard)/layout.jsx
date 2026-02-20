import TopBar from "../../components/layout/TopBar";
import SidebarNav from "../../components/layout/SidebarNav";
export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar />
      <div className="grid min-h-[calc(100vh-64px)] grid-cols-1 md:grid-cols-[260px_1fr]">
        <aside className="rounded-lg bg-white shadow-sm">
          <SidebarNav />
        </aside>
        <main className="rounded-lg bg-white p-6 shadow-sm">
          {children}
        </main>
      </div>
    </div>
  );
}