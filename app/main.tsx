import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./root";

//display our app all here on main at the root element
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
