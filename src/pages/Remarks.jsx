import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./Remarks.css";

export default function Remarks() {
  const [date, setDate] = useState(new Date());

  return (
    <div className="remarks-container">
      <h2>Remarks & Event Calendar</h2>

      <div className="calendar-section">
        <h3>📅 Upcoming Events</h3>
        <Calendar onChange={setDate} value={date} />
        <p className="selected-date">
          Selected Date: {date.toDateString()}
        </p>
      </div>

      <div className="remarks-section">
        <h3>📝 Remarks</h3>
        <p>View or add your activity feedback and performance remarks here.</p>
      </div>
    </div>
  );
}
