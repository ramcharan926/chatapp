import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ClerkProvider, useAuth } from "@clerk/react";
import { BrowserRouter } from "react-router";
import { setGetTokenFunction } from "./lib/axios";

function AxiosSetup() {
  const { getToken } = useAuth();

  setGetTokenFunction(getToken);

  return <App />;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ClerkProvider
      publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}
    >
      <BrowserRouter>
        <AxiosSetup />
      </BrowserRouter>
    </ClerkProvider>
  </StrictMode>
);