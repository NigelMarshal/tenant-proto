import React, { useState } from "react";
import { SessionContext } from "./SessionContext";

//Stands in for the login when no Auth0 values are set
const DemoSession = ({ children }) => {
  //The home address starts on the splash page, an inner page opens at once
  const [isOpen, setIsOpen] = useState(window.location.pathname !== "/");
  const session = {
    isDemo: true,
    isLoading: false,
    isAuthenticated: isOpen,
    user: { name: "Demo Tenant" },
    login: () => setIsOpen(true),
    logout: () => window.location.assign("/"),
  };
  return (
    <SessionContext.Provider value={session}>
      {children}
    </SessionContext.Provider>
  );
};

export default DemoSession;
