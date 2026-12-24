import { createContext, useContext } from "react";

//Who is logged in and how to log in and out, filled by Auth0Session or DemoSession
export const SessionContext = createContext(null);
export const useSession = () => useContext(SessionContext);
