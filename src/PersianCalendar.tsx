import React, { useState } from "react";
import jalaali from "jalaali-js";
import holidaysByYear from "./data/index";

interface PersianCalendarProps {
  onSelectDate?: (day: number, month: number, year: number) => void;
  defaultDate?: Date | string;
}

const PersianCalendar: React.FC<PersianCalendarProps> = ({
  onSelectDate,
  defaultDate,
}) => {
  const today = jalaali.toJalaali(new Date());

  let defaultJalali = today;

  if (defaultDate) {
    if (defaultDate instanceof Date) {
      // اگه واقعا Date بود
      defaultJalali = jalaali.toJalaali(defaultDate);
    } else if (typeof defaultDate === "string") {
      // اگه استرینگ بود (مثلا 1403/07/29)
      const [jy, jm, jd] = defaultDate.split("/").map(Number);
      const g = jalaali.toGregorian(jy, jm, jd);
      defaultJalali = jalaali.toJalaali(new Date(g.gy, g.gm - 1, g.gd));
    }
  }

  const months = [
    "فروردین",
    "اردیبهشت",
    "خرداد",
    "تیر",
    "مرداد",
    "شهریور",
    "مهر",
    "آبان",
    "آذر",
    "دی",
    "بهمن",
    "اسفند",
  ];

  const [selectedYear, setSelectedYear] = useState(defaultJalali.jy);
  const [selectedMonth, setSelectedMonth] = useState(defaultJalali.jm);
  const [selectedDay, setSelectedDay] = useState<number | null>(
    defaultJalali.jd
  );

  const daysInMonth = jalaali.jalaaliMonthLength(selectedYear, selectedMonth);
  const holidaysForYear = holidaysByYear[selectedYear] || [];
  const boxHeight = 40;

  const weekDays = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

  const firstDayDate = jalaali.jalaaliToDateObject(
    selectedYear,
    selectedMonth,
    1
  );
  const startDayOfWeek = (firstDayDate.getDay() + 1) % 7;

  const isHoliday = (day: number) => {
    const formatted = `${selectedYear}/${String(selectedMonth).padStart(
      2,
      "0"
    )}/${String(day).padStart(2, "0")}`;

    const dateObj = jalaali.jalaaliToDateObject(
      selectedYear,
      selectedMonth,
      day
    );
    const isFriday = dateObj.getDay() === 5;
    return holidaysForYear.includes(formatted) || isFriday;
  };

  const isBeforeToday = (day: number) => {
    if (selectedYear < today.jy) return true;
    if (selectedYear === today.jy && selectedMonth < today.jm) return true;
    if (
      selectedYear === today.jy &&
      selectedMonth === today.jm &&
      day < today.jd
    )
      return true;
    return false;
  };

  const handlePrevMonth = () => {
    let newMonth = selectedMonth - 1;
    let newYear = selectedYear;
    if (newMonth < 1) {
      newMonth = 12;
      newYear -= 1;
    }
    setSelectedMonth(newMonth);
    setSelectedYear(newYear);
  };

  const handleNextMonth = () => {
    let newMonth = selectedMonth + 1;
    let newYear = selectedYear;
    if (newMonth > 12) {
      newMonth = 1;
      newYear += 1;
    }
    setSelectedMonth(newMonth);
    setSelectedYear(newYear);
  };

  return (
    <div style={calendarWrapper}>
      <div style={headerStyle}>
        <button style={navButtonStyle} onClick={handlePrevMonth}>
          {"<"}
        </button>

        <div style={yearMonthStyle}>
          <input
            type="number"
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            style={yearInputStyle}
            placeholder="سال"
          />

          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
            style={monthSelectStyle}
          >
            {months.map((m, i) => (
              <option key={i} value={i + 1}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <button style={navButtonStyle} onClick={handleNextMonth}>
          {">"}
        </button>
      </div>

      <div style={weekRow}>
        {weekDays.map((day) => (
          <div key={day} style={weekDayCell}>
            {day}
          </div>
        ))}

        {Array.from({ length: startDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} style={{ height: boxHeight }} />
        ))}

        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const holiday = isHoliday(day);
          const beforeToday = isBeforeToday(day);
          const disabled = holiday || beforeToday;
          const isSelected =
            defaultDate &&
            day === selectedDay &&
            selectedMonth === defaultJalali.jm &&
            selectedYear === defaultJalali.jy;

          return (
            <div
              key={`${selectedYear}-${selectedMonth}-${day}`} // 👈 کلید یکتا
              onClick={() =>
                !disabled && onSelectDate?.(day, selectedMonth, selectedYear)
              }
              style={{
                ...dayCell,
                backgroundColor: isSelected
                  ? "#1890ff"
                  : holiday
                  ? "#ff7875"
                  : disabled
                  ? "#f5f5f5"
                  : "#fff",
                color: holiday ? "#fff" : disabled ? "#bfbfbf" : "#000",
                cursor: disabled ? "not-allowed" : "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                if (!disabled)
                  e.currentTarget.style.backgroundColor = "#e6f7ff";
              }}
              onMouseLeave={(e) => {
                if (!disabled) e.currentTarget.style.backgroundColor = "#fff";
              }}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// استایل‌ها
const calendarWrapper: React.CSSProperties = {
  width: "420px",
  direction: "rtl",
  fontFamily: "Tahoma, sans-serif",
  border: "1px solid #f0f0f0",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  padding: "12px",
  backgroundColor: "#fff",
};

const headerStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  gap: "8px",
  marginBottom: 12,
  alignItems: "center",
};

const yearMonthStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  gap: "8px",
  alignItems: "center",
};

const yearInputStyle: React.CSSProperties = {
  width: "70px",
  padding: "4px",
  fontSize: "14px",
  textAlign: "center",
  borderRadius: "6px",
  border: "1px solid #d9d9d9",
};

const monthSelectStyle: React.CSSProperties = {
  padding: "4px",
  fontSize: "14px",
  borderRadius: "6px",
  border: "1px solid #d9d9d9",
};

const navButtonStyle: React.CSSProperties = {
  padding: "4px 8px",
  fontSize: "14px",
  borderRadius: "6px",
  border: "1px solid #d9d9d9",
  backgroundColor: "#fff",
  cursor: "pointer",
};

const weekRow: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(7, 1fr)",
  gap: "4px",
  textAlign: "center",
};

const weekDayCell: React.CSSProperties = {
  height: 30,
  lineHeight: "30px",
  fontWeight: "bold",
  backgroundColor: "#fafafa",
  borderRadius: "6px",
  fontSize: "13px",
};

const dayCell: React.CSSProperties = {
  height: 40,
  lineHeight: "40px",
  border: "1px solid #f0f0f0",
  borderRadius: "6px",
  fontSize: "13px",
  textAlign: "center",
  userSelect: "none",
};

export default PersianCalendar;
