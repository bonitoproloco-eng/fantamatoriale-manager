
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import "./styles/globals.css";
import "./styles/layout.css";
import "./styles/dashboard.css";
import "./styles/card.css";

import "./styles/buttons.css";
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
    <MantineProvider defaultColorScheme="light">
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
    </MantineProvider>
  </StrictMode>
);