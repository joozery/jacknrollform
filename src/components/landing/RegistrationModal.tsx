"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface RegistrationModalProps {
  children: React.ReactNode;
}

export function RegistrationModal({ children }: RegistrationModalProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    nickname: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error for this field
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = "กรุณากรอกชื่อจริง";
    if (!formData.lastName.trim()) newErrors.lastName = "กรุณากรอกนามสกุล";
    if (!formData.nickname.trim()) newErrors.nickname = "กรุณากรอกชื่อเล่น";
    
    const phoneRegex = /^[0-9]{10}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "กรุณากรอกเบอร์โทรศัพท์";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "เบอร์โทรศัพท์ต้องเป็นตัวเลข 10 หลัก";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "กรุณากรอกอีเมล";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");
    
    if (!validate()) return;
    
    setIsSubmitting(true);
    
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        if (data.error === "EMAIL_EXISTS") {
          setErrors({ ...errors, email: "อีเมลนี้ถูกใช้ลงทะเบียนไปแล้ว (จำกัด 1 สิทธิ์ต่อ 1 อีเมล)" });
        } else if (data.error === "NAME_EXISTS") {
          setErrors({ ...errors, firstName: "ชื่อและนามสกุลนี้ถูกใช้ลงทะเบียนไปแล้ว", lastName: "ชื่อและนามสกุลนี้ถูกใช้ลงทะเบียนไปแล้ว" });
        } else {
          setApiError(data.message || "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
        }
        setIsSubmitting(false);
        return;
      }
      
      setSuccess(true);
    } catch (error) {
      console.error(error);
      setApiError("ไม่สามารถเชื่อมต่อกับระบบได้ กรุณาตรวจสอบอินเทอร์เน็ตของคุณ");
    }
    
    setIsSubmitting(false);
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      // Reset state when closing
      setTimeout(() => {
        setSuccess(false);
        setFormData({ firstName: "", lastName: "", nickname: "", phone: "", email: "" });
        setErrors({});
        setApiError("");
      }, 300);
    }
    setOpen(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={
        <div className="w-full xl:w-auto flex shrink-0">
          {children}
        </div>
      } />
      
      <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden bg-white rounded-2xl border-0 shadow-2xl">
        <DialogHeader className="bg-gradient-to-r from-[#6b0303] to-[#8c0808] p-6 text-white m-0">
          <DialogTitle className="text-2xl font-bold text-center">
            ลงทะเบียนร่วมกิจกรรม
          </DialogTitle>
          <p className="text-red-200 text-sm text-center mt-2">
            จำกัดเพียง 300 สิทธิ์เท่านั้น!
          </p>
        </DialogHeader>

        <div className="p-6">
          {success ? (
            <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-2">
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">ลงทะเบียนสำเร็จ!</h3>
              <p className="text-gray-600">
                ระบบได้บันทึกข้อมูลและเวลาลงทะเบียนของคุณเรียบร้อยแล้ว<br/>
                เจอกันในวันงานนะครับ!
              </p>
              <button 
                onClick={() => setOpen(false)}
                className="mt-6 w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-xl transition-colors"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {apiError && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm flex items-center gap-2 border border-red-200">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{apiError}</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700">ชื่อจริง <span className="text-red-500">*</span></label>
                  <input 
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded-xl border ${errors.firstName ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-red-500'} focus:ring-2 focus:ring-red-200 outline-none transition-all text-gray-800`}
                    placeholder="ไม่ต้องใส่คำนำหน้า"
                  />
                  {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700">นามสกุล <span className="text-red-500">*</span></label>
                  <input 
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded-xl border ${errors.lastName ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-red-500'} focus:ring-2 focus:ring-red-200 outline-none transition-all text-gray-800`}
                    placeholder="นามสกุล"
                  />
                  {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">ชื่อเล่น <span className="text-gray-400 font-normal text-xs">(เผื่อเรียกหน้างาน)</span> <span className="text-red-500">*</span></label>
                <input 
                  name="nickname"
                  value={formData.nickname}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 rounded-xl border ${errors.nickname ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-red-500'} focus:ring-2 focus:ring-red-200 outline-none transition-all text-gray-800`}
                  placeholder="ชื่อเล่น"
                />
                {errors.nickname && <p className="text-xs text-red-500 mt-1">{errors.nickname}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">เบอร์โทรศัพท์ <span className="text-red-500">*</span></label>
                <input 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={10}
                  className={`w-full px-4 py-2.5 rounded-xl border ${errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-red-500'} focus:ring-2 focus:ring-red-200 outline-none transition-all text-gray-800`}
                  placeholder="08X-XXX-XXXX"
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">อีเมล <span className="text-gray-400 font-normal text-xs">(สำหรับตรวจสอบสิทธิ์)</span> <span className="text-red-500">*</span></label>
                <input 
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 rounded-xl border ${errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-red-500'} focus:ring-2 focus:ring-red-200 outline-none transition-all text-gray-800`}
                  placeholder="example@email.com"
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-[#8c0808] to-[#590101] hover:from-[#6b0303] hover:to-[#4a0000] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      กำลังบันทึกข้อมูล...
                    </>
                  ) : (
                    "ยืนยันการลงทะเบียน"
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
