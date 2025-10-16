import React, { useState } from "react";

const App = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  // Predefined events
  const events = [
    { date: "2025-10-05", title: "Meeting", description: "Team meeting at 10 AM" },
    { date: "2025-10-12", title: "Workshop", description: "React workshop session" },
    { date: "2025-10-16", title: "Holiday", description: "Public holiday - Office closed" },
  ];

  // Generate current month days
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Get events for selected date
  const selectedEvents = events.filter((e) => e.date === selectedDate);

  return (
    <div style={{ fontFamily: "Arial", textAlign: "center", padding: "20px" }}>
      <h2>📅 Interactive Calendar - {today.toLocaleString("default", { month: "long" })} {year}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "8px", maxWidth: "400px", margin: "0 auto" }}>
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const fullDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const hasEvent = events.some((e) => e.date === fullDate);

          return (
            <div
              key={day}
              onClick={() => setSelectedDate(fullDate)}
              style={{
                padding: "10px",
                borderRadius: "8px",
                cursor: "pointer",
                backgroundColor:
                  selectedDate === fullDate ? "#4CAF50" :
                  hasEvent ? "#FFD54F" : "#f0f0f0",
                color: selectedDate === fullDate ? "white" : "black",
              }}
            >
              {day}
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: "20px" }}>
        {selectedDate ? (
          selectedEvents.length > 0 ? (
            selectedEvents.map((event, index) => (
              <div key={index}>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>
            ))
          ) : (
            <p>No events on this date.</p>
          )
        ) : (
          <p>Select a date to see events.</p>
        )}
      </div>
    </div>
  );
};

export default App;
