import React from "react";
import { Auth0Provider, useAuth0 } from "@auth0/auth0-react";
import { SessionContext } from "./SessionContext";

const Auth0ToSession = ({ children }) => {
  const { isLoading, isAuthenticated, error, user, loginWithRedirect, logout } =
    useAuth0();
  const session = {
    isDemo: false,
    isLoading,
    isAuthenticated,
    error,
    user,
    login: () => loginWithRedirect(),
    logout: () =>
      logout({ logoutParams: { returnTo: window.location.origin } }),
  };
  return (
    <SessionContext.Provider value={session}>
      {children}
    </SessionContext.Provider>
  );
};

const Auth0Session = ({ domain, clientId, children }) => (
  <Auth0Provider
    domain={domain}
    clientId={clientId}
    authorizationParams={{ redirect_uri: window.location.origin }}
  >
    <Auth0ToSession>{children}</Auth0ToSession>
  </Auth0Provider>
);

export default Auth0Session;
