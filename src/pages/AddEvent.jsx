import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";

const AddEvent = () => {
  const { events, setEvents } = useContext(AppContext);

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleAddEvent = () => {
    // Basic validation
    if (!name || !date || !time) {
      alert("Please fill in all fields");
      return;
    }

    const newEvent = {
      id: Date.now(), // unique id
      name,
      date,
      time,
    };

    setEvents([...events, newEvent]);

    // Clear form
    setName("");
    setDate("");
    setTime("");
  };

  return (
    <div>
      <h1>Add Event</h1>

      <input
        type="text"
        placeholder="Event name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <button onClick={handleAddEvent}>Add Event</button>
    </div>
  );
};

export default AddEvent;
