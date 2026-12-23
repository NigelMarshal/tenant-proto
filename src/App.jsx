import "./assets/css/App.less";
import { Routes, Route } from "react-router";
import { Layout, Spin } from "antd";
import { useAuth0 } from "@auth0/auth0-react";
import { Navbar, Receipts, Homepage, AtpHeader } from "./Components";
import { MaintenanceRequest, MovingOutRequest } from "./Components/Forms";
import Documents from "./Components/Documents";
import SplashPage from "./Components/SplashPage";
import NotFound from "./Components/NotFound";

function App() {
  const { isLoading } = useAuth0();
  const { isAuthenticated } = useAuth0();

  if (isLoading)
    return (
      <Layout className="dashboard-loader">
        <Spin size="large" tip="Loading your dashboard..."></Spin>,
      </Layout>
    );
  return (
    <div className="app">
      {isAuthenticated && (
        <Layout>
          <Navbar />
          <Layout>
            <AtpHeader />
            <Routes>
              <Route
                path="/"
                element={
                  <Layout>
                    <Homepage />
                  </Layout>
                }
              />
              <Route
                path="/receipts"
                element={
                  <Layout>
                    <Receipts />
                  </Layout>
                }
              />
              <Route
                path="/maintenance-request"
                element={
                  <Layout>
                    <MaintenanceRequest />
                  </Layout>
                }
              />
              <Route
                path="/moving-out-request"
                element={
                  <Layout>
                    <MovingOutRequest />
                  </Layout>
                }
              />
              <Route
                path="/documents"
                element={
                  <Layout>
                    <Documents />
                  </Layout>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Layout.Footer style={{ textAlign: "center" }}>
              [A]TP ©2022 Created by Nigel Marshal
            </Layout.Footer>
          </Layout>
        </Layout>
      )}
      {!isAuthenticated && <SplashPage />}
    </div>
  );
}

export default App;
