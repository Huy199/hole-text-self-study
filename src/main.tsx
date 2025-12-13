import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Supports weights 100-900
import "./index.css";
import App from "./App";
import ModalProvider from "@context/ModalProvider";
import { ThemeProvider } from "@emotion/react";
import theme from "./configs/muiConfig";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <ModalProvider>
        <App />
      </ModalProvider>
    </ThemeProvider>
  </StrictMode>
);
