import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./styles.css";
import { initSmoothScroll } from "./motion";
import { LangProvider } from "./i18n";
import App from "./App";

initSmoothScroll();

// Set in index.html when the visitor's language isn't English: drop the pre-rendered English page unseen.
const html = document.documentElement;
if (html.classList.contains("other-lang")) {
  document.getElementById("root")!.replaceChildren();
  html.classList.remove("other-lang");
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <LangProvider>
      <BrowserRouter><App /></BrowserRouter>
    </LangProvider>
  </React.StrictMode>
);
