"use client";

import { 
  Bell, Menu, Search, Filter, Download, ChevronLeft, ChevronRight, MoreHorizontal, RefreshCw, Trash2
} from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function RegistrationsPage() {
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRegistrations = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('registrations')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      if (data) setRegistrations(data);
    } catch (err) {
      console.error("Error fetching registrations:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const getStatusStyle = (status: string) => {
    if (status === 'มีสิทธิ์') {
      return 'bg-green-500/20 text-green-500 border border-green-500/20';
    }
    return 'bg-gray-500/20 text-gray-400 border border-gray-500/20';
  };

  const handleDelete = async (id: string) => {
    if (!confirm("คุณแน่ใจหรือไม่ว่าต้องการลบข้อมูลการลงทะเบียนนี้?")) return;
    
    try {
      const { error } = await supabase
        .from('registrations')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      
      // อัปเดตข้อมูลบนหน้าจอโดยไม่ต้องโหลดใหม่
      setRegistrations(prev => prev.filter(r => r.id !== id));
    } catch (err) {
      console.error("Delete error:", err);
      alert("ไม่สามารถลบข้อมูลได้ กรุณาลองใหม่อีกครั้ง");
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    const d = new Date(dateString);
    return d.toLocaleString('th-TH', { 
      year: 'numeric', month: 'short', day: 'numeric', 
      hour: '2-digit', minute: '2-digit' 
    });
  };

  const handleExportCSV = () => {
    if (registrations.length === 0) {
      alert("ไม่มีข้อมูลให้ Export");
      return;
    }

    // สร้างส่วนหัวคอลัมน์
    const headers = ['ลำดับ', 'รหัส (ID)', 'วันที่ลงทะเบียน', 'อีเมล', 'ชื่อ', 'นามสกุล', 'ชื่อเล่น', 'เบอร์โทร', 'สถานะ'];
    
    // สร้างข้อมูลแต่ละแถว
    const csvRows = registrations.map((row, index) => {
      const rowData = [
        index + 1,
        row.id,
        formatDate(row.created_at),
        row.email,
        row.first_name,
        row.last_name,
        row.nickname || '',
        row.phone,
        row.status || 'มีสิทธิ์'
      ];
      // ป้องกัน Error หากมีลูกน้ำ (,) ในข้อความ
      return rowData.map(field => `"${String(field).replace(/"/g, '""')}"`).join(',');
    });

    // รวมข้อมูล
    const csvContent = [headers.join(','), ...csvRows].join('\n');
    
    // ใส่ BOM (\uFEFF) เพื่อให้ Microsoft Excel อ่านภาษาไทยออก
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    // สั่งดาวน์โหลด
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `registrations_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col h-full w-full">
      {/* Header */}
      <header className="h-[72px] flex items-center justify-between px-6 lg:px-8 border-b border-white/5 shrink-0 bg-[#141414]/50 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button className="lg:hidden p-1.5 text-gray-400 hover:text-white bg-white/5 rounded-lg">
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-lg lg:text-xl font-bold text-white tracking-tight">การลงทะเบียน</h1>
            <p className="text-[13px] text-gray-400 font-medium">จัดการข้อมูลผู้ลงทะเบียนทั้งหมด</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={fetchRegistrations}
            className="p-2 text-gray-400 hover:text-white bg-white/5 rounded-full transition-colors"
            title="รีเฟรชข้อมูล"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <div className="relative cursor-pointer hover:bg-white/5 p-2 rounded-full transition-colors hidden sm:block">
            <Bell className="w-5 h-5 text-gray-400" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-[#141414]"></span>
          </div>
          <button 
            onClick={handleExportCSV}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 custom-scrollbar">
        
        <div className="bg-[#141414] border border-white/5 rounded-2xl shadow-lg flex flex-col h-full min-h-[500px]">
          
          {/* Filters Bar */}
          <div className="p-5 border-b border-white/5 flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
            
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input 
                type="text" 
                placeholder="ค้นหาชื่อ, เบอร์โทร, อีเมล..." 
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-[13px] text-white focus:outline-none focus:border-red-500/50 transition-colors"
              />
            </div>

            {/* Dropdowns */}
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                <Filter className="w-3.5 h-3.5 text-gray-400" />
                <select className="bg-transparent text-[13px] text-white outline-none cursor-pointer border-none min-w-[120px]">
                  <option className="bg-[#1a1a1a]">สถานะทั้งหมด</option>
                  <option className="bg-[#1a1a1a]">มีสิทธิ์</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="flex-1 overflow-x-auto relative min-h-[300px]">
            {loading ? (
              <div className="absolute inset-0 flex items-center justify-center bg-[#141414]/50 backdrop-blur-sm z-10">
                <div className="flex flex-col items-center gap-3">
                  <RefreshCw className="w-8 h-8 text-red-500 animate-spin" />
                  <span className="text-gray-400 text-sm font-medium">กำลังโหลดข้อมูล...</span>
                </div>
              </div>
            ) : null}

            <table className="w-full text-left min-w-[1000px]">
              <thead>
                <tr className="border-b border-white/5 text-[13px] font-medium text-gray-400 bg-white/[0.02]">
                  <th className="py-4 px-5 font-medium whitespace-nowrap">ลำดับ</th>
                  <th className="py-4 px-5 font-medium whitespace-nowrap">รหัส (ID)</th>
                  <th className="py-4 px-5 font-medium">วันที่ลงทะเบียน (Timestamp)</th>
                  <th className="py-4 px-5 font-medium">อีเมล</th>
                  <th className="py-4 px-5 font-medium">ชื่อ-นามสกุล</th>
                  <th className="py-4 px-5 font-medium">เบอร์โทร</th>
                  <th className="py-4 px-5 font-medium">สถานะ</th>
                  <th className="py-4 px-5 font-medium text-right">จัดการ</th>
                </tr>
              </thead>
              <tbody className="text-[13px]">
                {registrations.length === 0 && !loading ? (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-gray-500">
                      ยังไม่มีข้อมูลผู้ลงทะเบียนในขณะนี้
                    </td>
                  </tr>
                ) : (
                  registrations.map((row, index) => (
                    <tr key={row.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                      <td className="py-4 px-5 text-gray-400">{index + 1}</td>
                      <td className="py-4 px-5 text-gray-500 font-mono text-[11px] max-w-[100px] truncate" title={row.id}>
                        {row.id.split('-')[0]}...
                      </td>
                      <td className="py-4 px-5 text-gray-400">{formatDate(row.created_at)}</td>
                      <td className="py-4 px-5 text-gray-300">{row.email}</td>
                      <td className="py-4 px-5">
                        <div className="flex flex-col">
                          <span className="text-white font-medium">{row.first_name} {row.last_name}</span>
                          {row.nickname && <span className="text-[11px] text-gray-500">ชื่อเล่น: {row.nickname}</span>}
                        </div>
                      </td>
                      <td className="py-4 px-5 text-gray-300">{row.phone}</td>
                      <td className="py-4 px-5">
                        <span className={`px-2.5 py-1 rounded-md text-[10.5px] font-semibold tracking-wide ${getStatusStyle(row.status)}`}>
                          {row.status || 'มีสิทธิ์'}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <button 
                          onClick={() => handleDelete(row.id)}
                          title="ลบข้อมูล"
                          className="p-1.5 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-md transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t border-white/5 flex items-center justify-between text-[13px]">
            <span className="text-gray-500">
              แสดงทั้งหมด {registrations.length} รายการ
            </span>
            <div className="flex items-center gap-1">
              <button className="p-1.5 text-gray-500 hover:text-white hover:bg-white/10 rounded-md transition-colors disabled:opacity-50" disabled>
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 rounded-md bg-red-600 text-white font-medium flex items-center justify-center">1</button>
              <button className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-md transition-colors disabled:opacity-50" disabled>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
}
