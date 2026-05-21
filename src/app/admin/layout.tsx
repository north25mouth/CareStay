import Link from "next/link";
import { LayoutDashboard, FileText, LogOut, Bell } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex w-60 bg-white border-r border-slate-200 flex-col fixed h-full z-10">
        <div className="p-5 border-b border-slate-100">
          <h1 className="text-lg font-bold text-slate-800">CareStay</h1>
          <p className="text-xs text-slate-400 mt-0.5">Admin Portal</p>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <LayoutDashboard className="w-4 h-4" />
            ダッシュボード
          </Link>
          <Link
            href="/admin/records"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <FileText className="w-4 h-4" />
            支援記録
          </Link>
        </nav>

        <div className="p-3 border-t border-slate-100">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg mb-1">
            <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">田</div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-700 truncate">田中 支援担当</p>
              <p className="text-[10px] text-slate-400">f1施設</p>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-slate-600 transition-colors">
            <LogOut className="w-3.5 h-3.5" />
            ログアウト
          </Link>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between z-10">
        <span className="text-base font-bold text-slate-800">CareStay Admin</span>
        <Bell className="w-5 h-5 text-slate-400" />
      </div>

      {/* Main content */}
      <main className="flex-1 md:ml-60 pt-14 md:pt-0">
        {children}
      </main>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-2 flex justify-around z-10">
        <Link href="/admin/dashboard" className="flex flex-col items-center gap-1 text-slate-500 hover:text-blue-600 py-1">
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px]">ダッシュボード</span>
        </Link>
        <Link href="/admin/records" className="flex flex-col items-center gap-1 text-slate-500 hover:text-blue-600 py-1">
          <FileText className="w-5 h-5" />
          <span className="text-[10px]">支援記録</span>
        </Link>
      </nav>
    </div>
  );
}
