import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import "./index.css";

import App from "./App.jsx";
import Projector from "./Projector.jsx";
import Teams from "./Teams.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<App />}
        />

        <Route
          path="/projector"
          element={<Projector />}
        />

        <Route
          path="/teams"
          element={<Teams />}
        />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);