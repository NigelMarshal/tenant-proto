import React, { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { ConfigProvider } from "antd";
import App from "./App";
import DemoSession from "./DemoSession";
import { antdTheme } from "./antdTheme";
import { BrowserRouter as Router } from "react-router";
import { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
const domain = import.meta.env.REACT_APP_AUTH0_DOMAIN;
const clientId = import.meta.env.REACT_APP_AUTH0_CLIENT_ID;

//Auth0 stops on an empty address, so without both values it is not loaded at all
const Session =
  domain && clientId ? lazy(() => import("./Auth0Session")) : DemoSession;

//The "Request sent" message opens outside the page tree, so it gets the theme here
ConfigProvider.config({ theme: antdTheme });

createRoot(document.getElementById("root")).render(
  <ParticlesProvider init={loadSlim}>
    <Suspense fallback={null}>
      <Session domain={domain} clientId={clientId}>
        <Router>
          <ConfigProvider theme={antdTheme}>
            <App />
          </ConfigProvider>
        </Router>
      </Session>
    </Suspense>
  </ParticlesProvider>
);
