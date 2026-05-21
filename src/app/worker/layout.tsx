import Link from "next/link";
import { Home, MessageCircle, BookOpen, LogOut } from "lucide-react";

export default function WorkerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-blue-600">CareStay</span>
          <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">Worker</span>
        </div>
        <Link href="/" className="text-slate-400 hover:text-slate-600">
          <LogOut className="w-5 h-5" />
        </Link>
      </header>

      <main className="flex-1 pb-24">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-2 flex justify-around">
        <Link href="/worker/dashboard" className="flex flex-col items-center gap-1 text-slate-500 hover:text-blue-600 transition-colors py-1">
          <Home className="w-6 h-6" />
          <span className="text-xs">ホーム</span>
        </Link>
        <Link href="/worker/sos" className="flex flex-col items-center gap-1 text-slate-500 hover:text-blue-600 transition-colors py-1">
          <MessageCircle className="w-6 h-6" />
          <span className="text-xs">相談</span>
        </Link>
        <Link href="/worker/links" className="flex flex-col items-center gap-1 text-slate-500 hover:text-blue-600 transition-colors py-1">
          <BookOpen className="w-6 h-6" />
          <span className="text-xs">学習</span>
        </Link>
      </nav>
    </div>
  );
}
