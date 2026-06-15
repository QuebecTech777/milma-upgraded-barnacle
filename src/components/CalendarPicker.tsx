import { useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isBefore, isAfter, parseISO, addMonths, subMonths } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarPickerProps {
  selectedDate: string;
  onSelect: (date: string) => void;
  minDate?: string;
  maxDate?: string;
  blockedDates?: string[];
}

export function CalendarPicker({ selectedDate, onSelect, minDate, maxDate, blockedDates = [] }: CalendarPickerProps) {
  const validMinDate = minDate ? parseISO(minDate) : new Date();
  const initialMonth = selectedDate ? parseISO(selectedDate) : validMinDate;
  const [currentMonth, setCurrentMonth] = useState(initialMonth);

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const isDateDisabled = (date: Date) => {
    if (minDate && isBefore(date, validMinDate)) return true;
    if (maxDate && isAfter(date, parseISO(maxDate))) return true;
    const dateStr = format(date, "yyyy-MM-dd");
    if (blockedDates.includes(dateStr)) return true;
    return false;
  };

  return (
    <div className="bg-white border text-sm border-slate-200 rounded-xl w-full shadow-sm overflow-hidden">
      <div className="flex justify-between items-center p-4 bg-slate-50 border-b border-slate-200">
        <button type="button" onClick={prevMonth} className="p-1.5 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg shadow-sm transition">
          <ChevronLeft className="w-5 h-5 text-slate-600" />
        </button>
        <span className="font-bold text-slate-800 tracking-tight">{format(currentMonth, "MMMM yyyy")}</span>
        <button type="button" onClick={nextMonth} className="p-1.5 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg shadow-sm transition">
          <ChevronRight className="w-5 h-5 text-slate-600" />
        </button>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-7 gap-1 text-center font-bold text-slate-400 mb-2 text-xs uppercase tracking-wider">
          {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=><div key={d}>{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {Array.from({ length: startOfMonth(currentMonth).getDay() }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {days.map(date => {
            const disabled = isDateDisabled(date);
            const dateStr = format(date, "yyyy-MM-dd");
            const selected = selectedDate === dateStr;
            return (
              <button
                key={dateStr}
                type="button"
                disabled={disabled}
                onClick={() => onSelect(dateStr)}
                className={`w-full aspect-square flex items-center justify-center rounded-lg transition-colors text-sm ${
                  selected ? 'bg-emerald-600 text-white font-bold ring-2 ring-emerald-600 ring-offset-2' :
                  disabled ? 'text-slate-300 line-through cursor-not-allowed bg-slate-50 opacity-50' :
                  'text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 font-semibold'
                }`}
              >
                {format(date, "d")}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
