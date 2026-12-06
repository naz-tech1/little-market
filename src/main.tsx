import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App";
import Providers from "./app/providers";
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('The root element "#root" was not found in index.html.');
}

createRoot(rootElement).render(
  <StrictMode>
    <Providers>
      <App />
    </Providers>
  </StrictMode>,
);