import { Calendar, Clock, MapPin } from "lucide-react";

export function EventInfo() {
  return (
    <div className="flex flex-row justify-between items-start md:items-center w-full text-white gap-2 md:gap-6 xl:gap-8">
      {/* Date */}
      <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-3 group w-1/3 md:w-auto justify-center xl:justify-start text-center md:text-left">
        <div className="p-2 md:p-2.5 bg-red-950/40 rounded-xl border border-red-500/30 group-hover:border-red-400/60 transition-colors flex-shrink-0">
            <Calendar className="w-5 h-5 md:w-6 md:h-6 text-red-400" strokeWidth={1.75} />
        </div>
        <div className="flex flex-col">
          <span className="text-[9px] md:text-[11px] text-red-200/80 font-medium tracking-wider md:mb-0.5">วันจัดงาน</span>
          <span className="font-semibold text-[10px] sm:text-sm md:text-base tracking-tight whitespace-nowrap">15 ก.ค. 69</span>
        </div>
      </div>
      
      {/* Separator */}
      <div className="hidden md:block w-px h-10 md:h-12 bg-gradient-to-b from-transparent via-red-500/40 to-transparent shrink-0"></div>
      <div className="block md:hidden w-px h-10 bg-red-500/20 shrink-0 mt-2"></div>

      {/* Time */}
      <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-3 group w-1/3 md:w-auto justify-center xl:justify-start text-center md:text-left">
        <div className="p-2 md:p-2.5 bg-red-950/40 rounded-xl border border-red-500/30 group-hover:border-red-400/60 transition-colors flex-shrink-0">
            <Clock className="w-5 h-5 md:w-6 md:h-6 text-red-400" strokeWidth={1.75} />
        </div>
        <div className="flex flex-col">
          <span className="text-[9px] md:text-[11px] text-red-200/80 font-medium tracking-wider md:mb-0.5">เวลา</span>
          <span className="font-semibold text-[10px] sm:text-sm md:text-base tracking-tight whitespace-nowrap">13:00 - 17:00</span>
        </div>
      </div>

      {/* Separator */}
      <div className="hidden md:block w-px h-10 md:h-12 bg-gradient-to-b from-transparent via-red-500/40 to-transparent shrink-0"></div>
      <div className="block md:hidden w-px h-10 bg-red-500/20 shrink-0 mt-2"></div>

      {/* Location */}
      <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-3 group w-1/3 md:w-auto justify-center xl:justify-start text-center md:text-left">
        <div className="p-2 md:p-2.5 bg-red-950/40 rounded-xl border border-red-500/30 group-hover:border-red-400/60 transition-colors flex-shrink-0">
            <MapPin className="w-5 h-5 md:w-6 md:h-6 text-red-400" strokeWidth={1.75} />
        </div>
        <div className="flex flex-col">
          <span className="text-[9px] md:text-[11px] text-red-200/80 font-medium tracking-wider md:mb-0.5">สถานที่</span>
          <span className="font-semibold text-[10px] sm:text-sm md:text-base leading-tight tracking-tight whitespace-nowrap">
            CTW<span className="hidden sm:inline"> Eden Zone</span>
          </span>
        </div>
      </div>
    </div>
  );
}
