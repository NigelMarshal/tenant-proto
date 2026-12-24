import React from "react";
import { Layout, Typography, Avatar, Button } from "antd";
import { useSession } from "../SessionContext";
const { Header } = Layout;

const AtpHeader = () => {
  const { user, logout } = useSession();
  return (
    <Header className="header">
      <Typography.Title
        ellipsis
        style={{ color: "white", padding: "0 1rem" }}
        level={3}
      >
        Hello, {user.name}!
      </Typography.Title>
      <Avatar style={{ float: "right" }} src={user.picture} alt="" size="large">
        {user.name?.[0]}
      </Avatar>
      <div className="log-action-container">
        <Button type="primary" onClick={logout}>
          Logout
        </Button>
      </div>
    </Header>
  );
};

export default AtpHeader;
