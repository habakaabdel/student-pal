import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

/*
  There is one theme. ?theme=light and ?theme=dark are both read and both
  ignored, deliberately: the students page on alignmentandintegration.com
  appends ?theme=light to the frame source, and that link has to keep working
  without warning about a parameter this app no longer has an opinion about.
*/

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
