import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Calendar = () => {
  const [selectedDate1, setSelectedDate1] = useState(null);
  const [selectedDate2, setSelectedDate2] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const previousMonthLastDay = new Date(year, month, 0).getDate();
    const days = [];

    // Fill in dates from previous month
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        day: previousMonthLastDay - i,
        monthOffset: -1,
      });
    }

    // Fill in dates for the current month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        day: i,
        monthOffset: 0,
      });
    }

    // Fill in dates from next month to complete the last week
    let nextDay = 1;
    while (days.length % 7 !== 0) {
      days.push({
        day: nextDay,
        monthOffset: 1,
      });
      nextDay += 1;
    }

    return days;
  };

  const handleDateClick = (dayObj) => {
    if (!dayObj) return;

    const adjustedMonth = currentMonth.getMonth() + dayObj.monthOffset;
    const adjustedYear =
      currentMonth.getFullYear() +
      (adjustedMonth < 0 ? -1 : adjustedMonth > 11 ? 1 : 0);
    const normalizedMonth = (adjustedMonth + 12) % 12;

    const selected = new Date(adjustedYear, normalizedMonth, dayObj.day);

    if (!selectedDate1) {
      setSelectedDate1(selected);
    } else if (selected.getTime() !== selectedDate1.getTime()) {
      setSelectedDate2(selected);
    }
  };

  const getDayName = (date) => {
    if (!date) return "";
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    return days[date.getDay()];
  };

  const getDaysRemainingInYear = (date) => {
    if (!date) return 0;
    const year = date.getFullYear();
    const endOfYear = new Date(year, 11, 31);
    const daysRemaining = Math.ceil((endOfYear - date) / (1000 * 60 * 60 * 24));
    return daysRemaining;
  };

  const getDaysBetween = (date1, date2) => {
    if (!date1 || !date2) return 0;
    const timeDiff = Math.abs(date2 - date1);
    const daysBetween = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    return daysBetween;
  };

  const nextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1),
    );
  };

  const prevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1),
    );
  };

  const days = getDaysInMonth(currentMonth);

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <button className="btn btn-outline-primary" onClick={prevMonth}>
            &lt;
          </button>
          <h5 className="mb-0">
            {months[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </h5>
          <button className="btn btn-outline-primary" onClick={nextMonth}>
            &gt;
          </button>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered text-center">
              <thead>
                <tr>
                  {daysOfWeek.map((day) => (
                    <th key={day} className="bg-light">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from(
                  { length: Math.ceil(days.length / 7) },
                  (_, weekIndex) => (
                    <tr key={weekIndex}>
                      {days
                        .slice(weekIndex * 7, (weekIndex + 1) * 7)
                        .map((dayObj, index) => {
                          const isCurrentMonth = dayObj.monthOffset === 0;
                          const selected =
                            (selectedDate1 &&
                              selectedDate1.getDate() === dayObj.day &&
                              selectedDate1.getMonth() ===
                                (currentMonth.getMonth() +
                                  dayObj.monthOffset +
                                  12) %
                                  12 &&
                              selectedDate1.getFullYear() ===
                                currentMonth.getFullYear() +
                                  (currentMonth.getMonth() +
                                    dayObj.monthOffset <
                                  0
                                    ? -1
                                    : currentMonth.getMonth() +
                                          dayObj.monthOffset >
                                        11
                                      ? 1
                                      : 0)) ||
                            (selectedDate2 &&
                              selectedDate2.getDate() === dayObj.day &&
                              selectedDate2.getMonth() ===
                                (currentMonth.getMonth() +
                                  dayObj.monthOffset +
                                  12) %
                                  12 &&
                              selectedDate2.getFullYear() ===
                                currentMonth.getFullYear() +
                                  (currentMonth.getMonth() +
                                    dayObj.monthOffset <
                                  0
                                    ? -1
                                    : currentMonth.getMonth() +
                                          dayObj.monthOffset >
                                        11
                                      ? 1
                                      : 0));

                          return (
                            <td key={index}>
                              <button
                                className={`btn w-100 
                                  ${selected ? "btn-primary" : isCurrentMonth ? "text-black btn-outline-secondary" : "btn-light"}`}
                                onClick={() => handleDateClick(dayObj)}
                              >
                                {dayObj.day}
                              </button>
                            </td>
                          );
                        })}
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
          <div className="mt-3">
            {selectedDate1 && (
              <div className="alert alert-info">
                Selected Date 1: {selectedDate1.toDateString()} -{" "}
                {getDayName(selectedDate1)}
              </div>
            )}
            {selectedDate2 && (
              <div className="alert alert-info">
                Selected Date 2: {selectedDate2.toDateString()} -{" "}
                {getDayName(selectedDate2)}
                <br />
                Days Between: {getDaysBetween(selectedDate1, selectedDate2)}
              </div>
            )}
            {(selectedDate1 || selectedDate2) && (
              <button
                className="btn btn-warning"
                onClick={() => {
                  setSelectedDate1(null);
                  setSelectedDate2(null);
                }}
              >
                Reset Dates
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
