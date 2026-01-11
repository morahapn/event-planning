import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header style={{ padding: "10px", background: "#eee" }}>
      <nav>
        <Link to="/dashboard" style={{ margin: "10px" }}>
          Dashboard
        </Link>
        <Link to="/add-event" style={{ margin: "10px" }}>
          Add Event
        </Link>
        <Link to="/help" style={{ margin: "10px" }}>
          Help
        </Link>
      </nav>
    </header>
  );
};

export default Header;
