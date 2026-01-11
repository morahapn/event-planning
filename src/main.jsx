import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // ✅ Import BrowserRouter
import "./index.css";
import "./styles/App.css";
import App from "./App.jsx";
import { AppProvider } from "./context/AppContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppProvider>
      <BrowserRouter>
        {" "}
        {/* ✅ Wrap App with BrowserRouter */}
        <App />
      </BrowserRouter>
    </AppProvider>
  </StrictMode>
);
