import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Dashboard = () => {
  const { events } = useContext(AppContext);

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome! You are logged in.</p>

      <h2>Your Events</h2>

      {events.length === 0 ? (
        <p>No events yet!</p>
      ) : (
        <ul>
          {events.map((event) => (
            <li key={event.id}>
              <strong>{event.name}</strong> <br />
              📅 {event.date} ⏰ {event.time}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dashboard;
