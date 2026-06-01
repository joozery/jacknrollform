"use client";

import { 
  Bell, Calendar as CalendarIcon, Users, FileText, 
  CheckCircle, ArrowUp, ArrowRight, Menu, Activity
} from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminDashboard() {
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const MAX_SLOTS = 300;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const { data } = await supabase
        .from('registrations')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (data) {
        setRegistrations(data);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  // คำนวณสถิติ
  const totalRegistrations = registrations.length;
  const remainingSlots = Math.max(0, MAX_SLOTS - totalRegistrations);
  
  // จำนวนคนลงทะเบียนวันนี้
  const today = new Date().toISOString().split('T')[0];
  const todayCount = registrations.filter(r => r.created_at.startsWith(today)).length;

  const stats = [
    { label: 'ผู้ลงทะเบียนทั้งหมด', value: `${totalRegistrations} คน`, change: 'จากโควต้า 300', changeText: '', icon: Users, color: 'text-red-500', bg: 'bg-red-500/20', trend: 'up', trendColor: 'text-red-500' },
    { label: 'สิทธิ์คงเหลือ', value: `${remainingSlots} สิทธิ์`, change: 'สิทธิ์เต็มปิดระบบ', changeText: '', icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-500/20', trend: 'neutral', trendColor: 'text-gray-400' },
    { label: 'การลงทะเบียนวันนี้', value: `${todayCount} คน`, change: 'ล่าสุดวันนี้', changeText: '', icon: FileText, color: 'text-yellow-500', bg: 'bg-yellow-500/20', trend: 'up', trendColor: 'text-yellow-500' },
  ];

  return (
    <div className="flex flex-col h-full w-full">
      {/* Header */}
      <header className="h-[72px] flex items-center justify-between px-6 lg:px-8 border-b border-white/5 shrink-0 bg-[#141414]/50 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button className="lg:hidden p-1.5 text-gray-400 hover:text-white bg-white/5 rounded-lg">
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-lg lg:text-xl font-bold text-white tracking-tight">หน้าหลัก</h1>
            <p className="text-[13px] text-gray-400 font-medium">ภาพรวมระบบลงทะเบียน</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative cursor-pointer hover:bg-white/5 p-2 rounded-full transition-colors hidden sm:block">
            <Bell className="w-5 h-5 text-gray-400" />
            {totalRegistrations > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-[#141414]"></span>
            )}
          </div>
          <div className="flex items-center gap-3 bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-2.5 cursor-pointer hover:border-white/20 transition-colors">
            <span className="text-[13px] text-gray-400 hidden md:block">อัปเดตล่าสุด</span>
            <span className="text-[13px] font-semibold text-white">ตอนนี้</span>
            <Activity className="w-4 h-4 text-green-500 ml-1 animate-pulse" />
          </div>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 custom-scrollbar space-y-5">
        
        {/* Banner */}
        <div className="w-full rounded-[1.5rem] overflow-hidden relative shadow-xl border border-white/5">
          <img src="/bannerdasbord.png" alt="Banner" className="w-full h-auto object-contain block" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="bg-[#141414] border border-white/5 rounded-2xl p-4 flex flex-col justify-between hover:bg-[#1a1a1a] transition-colors shadow-lg group">
              <div className="flex justify-between items-start mb-3">
                <span className="text-[13px] font-medium text-gray-400">{stat.label}</span>
                <div className={`p-2 rounded-lg ${stat.bg} group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1.5">
                  {loading ? '...' : stat.value}
                </h3>
                <div className="flex items-center gap-1.5 text-[11px]">
                  <span className={`font-semibold ${stat.trendColor}`}>{stat.change}</span>
                  <span className="text-gray-500">{stat.changeText}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Line Chart Mock */}
          <div className="lg:col-span-2 bg-[#141414] border border-white/5 rounded-2xl p-5 shadow-lg">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-[15px] font-bold text-white">แนวโน้มการลงทะเบียน (ตัวอย่างจำลองกราฟิก)</h2>
              <select className="bg-[#1a1a1a] border border-white/10 rounded-lg px-2.5 py-1 text-[13px] text-white outline-none cursor-pointer">
                <option>รายวัน</option>
              </select>
            </div>
            
            <div className="flex gap-5 mb-3 px-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]"></span>
                <span className="text-[13px] text-gray-400 font-medium">ยอดลงทะเบียน</span>
              </div>
            </div>

            {/* SVG Line Chart Mock */}
            <div className="w-full h-[180px] relative mt-4">
              <div className="absolute inset-0 flex flex-col justify-between text-[11px] text-gray-600 pb-5">
                <span>100</span><span>80</span><span>60</span><span>40</span><span>20</span><span>0</span>
              </div>
              <div className="ml-8 h-full">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-[calc(100%-24px)] overflow-visible">
                  <defs>
                    <linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="100" y2="20" stroke="#333" strokeWidth="0.5" strokeDasharray="2 2" />
                  <line x1="0" y1="40" x2="100" y2="40" stroke="#333" strokeWidth="0.5" strokeDasharray="2 2" />
                  <line x1="0" y1="60" x2="100" y2="60" stroke="#333" strokeWidth="0.5" strokeDasharray="2 2" />
                  <line x1="0" y1="80" x2="100" y2="80" stroke="#333" strokeWidth="0.5" strokeDasharray="2 2" />
                  <line x1="0" y1="100" x2="100" y2="100" stroke="#333" strokeWidth="0.5" />
                  
                  {/* Red Area & Line */}
                  <polygon points="0,100 0,95 20,85 40,60 60,70 80,40 100,50 100,100" fill="url(#redGrad)" />
                  <polyline points="0,95 20,85 40,60 60,70 80,40 100,50" fill="none" stroke="#ef4444" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
                </svg>

                {/* HTML Dots for Red Line */}
                {[
                  [0,95], [20,85], [40,60], [60,70], [80,40], [100,50]
                ].map((pt, idx) => (
                  <div 
                    key={`r-${idx}`} 
                    className="absolute w-[9px] h-[9px] bg-[#141414] border-2 border-[#ef4444] rounded-full transform -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${pt[0]}%`, top: `calc(${pt[1]}% - 24px * ${pt[1]/100})` }}
                  />
                ))}
                
                {/* X Axis labels */}
                <div className="flex justify-between text-[11px] text-gray-500 mt-2 pl-2">
                  <span>วันแรก</span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span>วันนี้</span>
                </div>
              </div>
            </div>
          </div>

          {/* Donut Chart (Website Only) */}
          <div className="bg-[#141414] border border-white/5 rounded-2xl p-5 shadow-lg flex flex-col">
            <h2 className="text-[15px] font-bold text-white mb-5">ช่องทางการลงทะเบียน</h2>
            <div className="flex-1 flex flex-col xl:flex-row items-center justify-center gap-6">
              
              <div className="relative w-36 h-36 shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#262626" strokeWidth="20" />
                  {/* Full Circle for Website */}
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#ef4444" strokeWidth="20" strokeDasharray="251.2" strokeDashoffset="0" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[11px] text-gray-400 font-medium">รวมทั้งหมด</span>
                  <span className="text-xl font-bold text-white leading-tight mt-0.5">{totalRegistrations}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 w-full">
                <div className="flex items-center justify-between text-[13px]">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full bg-red-500`}></span>
                    <span className="text-gray-300 font-medium">Website</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-white font-semibold">100%</span>
                    <span className="text-gray-500 text-[12px]">({totalRegistrations})</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-6">
          
          {/* Table */}
          <div className="lg:col-span-2 bg-[#141414] border border-white/5 rounded-2xl p-5 shadow-lg overflow-x-auto">
            <h2 className="text-[15px] font-bold text-white mb-4">การลงทะเบียนล่าสุด 5 อันดับแรก</h2>
            <table className="w-full text-left min-w-[600px]">
              <thead>
                <tr className="border-b border-white/5 text-[13px] font-medium text-gray-500">
                  <th className="pb-2.5 font-medium">ลำดับ</th>
                  <th className="pb-2.5 font-medium">ชื่อ-นามสกุล</th>
                  <th className="pb-2.5 font-medium">เบอร์โทร</th>
                  <th className="pb-2.5 font-medium">สถานะ</th>
                </tr>
              </thead>
              <tbody className="text-[13px]">
                {loading ? (
                  <tr><td colSpan={4} className="py-4 text-center text-gray-500">กำลังโหลด...</td></tr>
                ) : registrations.length === 0 ? (
                  <tr><td colSpan={4} className="py-4 text-center text-gray-500">ยังไม่มีผู้ลงทะเบียน</td></tr>
                ) : registrations.slice(0, 5).map((row, index) => (
                  <tr key={row.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-3 text-gray-400">{index + 1}</td>
                    <td className="py-3 text-white font-medium">{row.first_name} {row.last_name}</td>
                    <td className="py-3 text-gray-400">{row.phone}</td>
                    <td className="py-3">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold tracking-wide bg-green-500/20 text-green-500 border border-green-500/20">
                        {row.status || 'มีสิทธิ์'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <a href="/admin/registrations" className="mt-3 flex items-center justify-end gap-1 text-[13px] text-red-500 hover:text-red-400 transition-colors font-medium w-full group cursor-pointer block text-right">
              ดูทั้งหมด
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform inline" />
            </a>
          </div>

          {/* Summary */}
          <div className="bg-[#141414] border border-white/5 rounded-2xl p-5 shadow-lg flex flex-col">
            <h2 className="text-[15px] font-bold text-white mb-5">สรุปแคมเปญ</h2>
            <div className="flex-1 space-y-4">
              {[
                { label: 'โควต้าทั้งหมด', value: `${MAX_SLOTS} สิทธิ์`, icon: Users },
                { label: 'ผู้ลงทะเบียนแล้ว', value: `${totalRegistrations} สิทธิ์`, icon: CheckCircle },
                { label: 'สิทธิ์คงเหลือ', value: `${remainingSlots} สิทธิ์`, icon: FileText },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <item.icon className="w-4 h-4 text-gray-500" />
                    <span className="text-[13px] text-gray-400">{item.label}</span>
                  </div>
                  <span className="text-[13px] font-semibold text-white">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
              <p className="text-[11px] text-red-400 text-center">
                ระบบจะปิดรับลงทะเบียนอัตโนมัติเมื่อครบ 300 สิทธิ์
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
