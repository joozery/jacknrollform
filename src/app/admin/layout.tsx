"use client";

import { 
  Home, BarChart2, Users, Gift, Star, Ticket, 
  Settings, LogOut, ChevronDown 
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect, useState } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuth, setIsAuth] = useState<boolean | null>(null);

  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    const auth = sessionStorage.getItem("admin_auth");
    if (auth === "true") {
      setIsAuth(true);
      if (isLoginPage) router.push("/admin");
    } else {
      setIsAuth(false);
      if (!isLoginPage) router.push("/admin/login");
    }
  }, [pathname, isLoginPage, router]);

  const handleLogout = () => {
    sessionStorage.removeItem("admin_auth");
    router.push("/admin/login");
  };

  // ป้องกันหน้ากระพริบระหว่างตรวจสอบสิทธิ์
  if (isAuth === null) return <div className="h-[100svh] w-full bg-[#0a0a0a]" />;

  // ถ้าเป็นหน้า Login ให้ซ่อน Sidebar
  if (isLoginPage) {
    return (
      <div className="flex h-[100svh] w-full bg-[#0a0a0a] text-white font-sans overflow-hidden">
        {children}
      </div>
    );
  }
  return (
    <div className="flex h-[100svh] w-full bg-[#0a0a0a] text-white font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-[240px] hidden lg:flex flex-col bg-[#141414] border-r border-white/5 flex-shrink-0">
        {/* Logo Area */}
        <div className="h-24 w-full border-b border-red-800/50 relative">
          <img src="/logosidebar.png" alt="ซิกกี้ Logo" className="w-full h-full object-cover object-center absolute inset-0" />
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-1.5 custom-scrollbar">
          <Link 
            href="/admin" 
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-[13px] ${
              pathname === '/admin' 
                ? 'bg-gradient-to-r from-red-600/20 to-red-600/5 text-red-500 font-semibold border border-red-500/20' 
                : 'text-gray-400 font-medium hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Home className="w-4 h-4" />
            หน้าหลัก
          </Link>
          <Link 
            href="/admin/registrations" 
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-[13px] ${
              pathname === '/admin/registrations' 
                ? 'bg-gradient-to-r from-red-600/20 to-red-600/5 text-red-500 font-semibold border border-red-500/20' 
                : 'text-gray-400 font-medium hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Ticket className="w-4 h-4" />
            การลงทะเบียน
          </Link>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center justify-between bg-white/5 rounded-xl p-2.5 cursor-pointer hover:bg-white/10 transition-colors border border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gray-600 overflow-hidden shrink-0">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" className="w-full h-full object-cover bg-gray-200" />
              </div>
              <div className="flex flex-col">
                <span className="text-[13px] font-semibold text-white">Admin</span>
                <span className="text-[10px] text-gray-400">ผู้ดูแลระบบ</span>
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors w-full text-left font-medium text-[13px]"
          >
            <LogOut className="w-4 h-4" />
            ออกจากระบบ
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#0f0f0f]">
        <TooltipProvider>{children}</TooltipProvider>
      </main>
    </div>
  );
}
