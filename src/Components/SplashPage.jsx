import React from "react";
import { Alert, Card, Layout, Button, Typography } from "antd";
import { useSession } from "../SessionContext";
import splashAvatar from "../assets/images/splash-avatar.jpg";
import ParticleBackground from "./ParticleBackground";
const SplashPage = () => {
  const { isDemo, isAuthenticated, error, login } = useSession();
  return (
    <Layout className="splash-container">
      <ParticleBackground />
      {!isAuthenticated && (
        <Card
          title={<h1>Tenant Portal</h1>}
          className="splash-card"
          style={{ borderRadius: "10px" }}
          cover={
            <img
              alt="Wooden house with lit windows at dusk"
              src={splashAvatar}
            />
          }
        >
          {error && (
            <Alert
              type="error"
              showIcon
              message="The login did not work. Please try again."
              description={error.message}
              style={{ marginBottom: "1rem" }}
            />
          )}
          <Button type="primary" shape="round" onClick={login}>
            View your Tenant Dashboard
          </Button>
          {isDemo && (
            <Typography.Paragraph className="splash-demo">
              Demo, sample data
            </Typography.Paragraph>
          )}
        </Card>
      )}
    </Layout>
  );
};

export default SplashPage;
