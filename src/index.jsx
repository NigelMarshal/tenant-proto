import React, { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import DemoSession from "./DemoSession";
import { BrowserRouter as Router } from "react-router";
import { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
const domain = import.meta.env.REACT_APP_AUTH0_DOMAIN;
const clientId = import.meta.env.REACT_APP_AUTH0_CLIENT_ID;

//Auth0 stops on an empty address, so without both values it is not loaded at all
const Session =
  domain && clientId ? lazy(() => import("./Auth0Session")) : DemoSession;

createRoot(document.getElementById("root")).render(
  <ParticlesProvider init={loadSlim}>
    <Suspense fallback={null}>
      <Session domain={domain} clientId={clientId}>
        <Router>
          <App />
        </Router>
      </Session>
    </Suspense>
  </ParticlesProvider>
);
