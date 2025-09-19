import React, { useState, useRef, useEffect } from "react";
import ReactDOM from "react-dom";
import PersianCalendar from "./PersianCalendar";

const CalendarWrapper = () => {
  const [open, setOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  // بستن فقط وقتی بیرون واقعی کلیک بشه
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target as Node) &&
        !inputRef.current?.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleSelectDate = (day: number, month: number, year: number) => {
    const date = `${year}/${String(month).padStart(2, "0")}/${String(
      day
    ).padStart(2, "0")}`;
    setSelectedDate(date);
    setOpen(false);
  };

  // محاسبه موقعیت popup بر اساس اینپوت
  const getPopupStyle = (): React.CSSProperties => {
    if (!inputRef.current) return {};
    const rect = inputRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    const spaceBelow = windowHeight - rect.bottom;
    const popupHeight = 400; // ارتفاع حدودی تقویم (میتونی دقیق بزنی یا ref بزنی)

    let top = rect.bottom + 5;
    if (spaceBelow < popupHeight) {
      // اگه جا نداره، بالای input باز کن
      top = rect.top - popupHeight - 5;
    }

    return {
      position: "fixed",
      top,
      left: rect.left,
      zIndex: 1000,
      background: "#fff",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      borderRadius: "8px",
    };
  };

  return (
    <div style={{ display: "inline-block" }}>
      <input
        ref={inputRef}
        type="text"
        value={selectedDate || ""}
        onClick={() => setOpen(!open)}
        readOnly
        placeholder="انتخاب تاریخ"
        style={{
          width: "200px",
          padding: "8px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      />

      {open &&
        ReactDOM.createPortal(
          <div ref={popupRef} style={getPopupStyle()}>
            <PersianCalendar
              onSelectDate={handleSelectDate}
              defaultDate={selectedDate || undefined}
            />
          </div>,
          document.body
        )}
    </div>
  );
};

export default CalendarWrapper;
