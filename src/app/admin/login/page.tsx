"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // รหัสผ่านสำหรับการเข้าสู่ระบบ (สามารถเปลี่ยนได้ตามต้องการ)
    if (password === "admin123") {
      sessionStorage.setItem("admin_auth", "true");
      router.push("/admin");
    } else {
      setError(true);
    }
  };

  return (
    <div className="flex items-center justify-center w-full h-full relative">
      {/* Background */}
      <img src="/bannerdasbord.png" alt="bg" className="absolute inset-0 w-full h-full object-cover opacity-20" />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
      
      <div className="relative z-10 w-full max-w-md p-8 bg-[#141414] border border-white/10 rounded-2xl shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-red-600/20 text-red-500 flex items-center justify-center rounded-full mb-4">
            <Lock className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-white">ระบบจัดการหลังบ้าน</h1>
          <p className="text-gray-400 text-[13px] mt-1">กรุณากรอกรหัสผ่านเพื่อเข้าสู่ระบบ</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input 
              type="password" 
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder="รหัสผ่าน (Password)" 
              className={`w-full bg-[#1a1a1a] border ${error ? 'border-red-500' : 'border-white/10'} rounded-lg px-4 py-3 text-white text-[15px] focus:outline-none focus:border-red-500 transition-colors`}
            />
            {error && <p className="text-red-500 text-xs mt-1.5 ml-1">รหัสผ่านไม่ถูกต้อง</p>}
          </div>
          <button 
            type="submit" 
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors"
          >
            เข้าสู่ระบบ
          </button>
        </form>
      </div>
    </div>
  );
}
