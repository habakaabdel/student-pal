import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// Pin the theme before the first paint. ?theme=light is what the students page
// on alignmentandintegration.com passes when it embeds this app, and applying
// it from a React effect would show one frame of the wrong theme first.
const pinned = new URLSearchParams(window.location.search).get("theme");
if (pinned === "light" || pinned === "dark") {
  document.documentElement.setAttribute("data-theme", pinned);
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
