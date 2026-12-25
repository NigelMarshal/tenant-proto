import "antd/dist/reset.css";
import "./assets/css/App.less";
import { Routes, Route } from "react-router";
import { Alert, Layout, Spin } from "antd";
import { useSession } from "./SessionContext";
import { Navbar, Receipts, Homepage, AtpHeader } from "./Components";
import { MaintenanceRequest, MovingOutRequest } from "./Components/Forms";
import Documents from "./Components/Documents";
import SplashPage from "./Components/SplashPage";
import NotFound from "./Components/NotFound";

function App() {
  const { isDemo, isLoading, isAuthenticated } = useSession();

  if (isLoading)
    return (
      <Layout className="dashboard-loader">
        <Spin size="large" />
        <p className="dashboard-loader-text">Loading your dashboard...</p>
      </Layout>
    );
  return (
    <div className="app">
      {isAuthenticated && (
        <Layout>
          <Navbar />
          <Layout>
            <AtpHeader />
            {isDemo && (
              <Alert
                banner
                type="info"
                title="Demo, sample data. Nothing you fill in is kept or sent."
              />
            )}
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
