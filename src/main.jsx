import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import Intro from "./components/Intro.jsx";
import "./styles/fonts.css";
import "./styles/style.css";
import "./styles/hero.css";
import "./styles/home.css";
import "./styles/intro.css";

/* The site mounts only when the intro starts to slide away, so the hero animation plays right after it. */
function Root() {
  const [ready, setReady] = useState(false);
  return (
    <>
      {ready && <App />}
      <Intro onReveal={() => setReady(true)} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Root />
    </BrowserRouter>
  </React.StrictMode>
);