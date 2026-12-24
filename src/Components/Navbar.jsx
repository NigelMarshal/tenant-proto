import React, { useState } from "react";
import { Link, useLocation } from "react-router";
import { Layout, Menu, Typography, Avatar } from "antd";
import { HomeOutlined } from "@ant-design/icons";
import {
  FormOutlined,
  PieChartOutlined,
  FileOutlined,
} from "@ant-design/icons";
const { Sider } = Layout;

//Each key is the address of its page, so that the current page is marked
const menuItems = [
  { key: "/", icon: <PieChartOutlined />, label: <Link to="/">Home</Link> },
  {
    key: "/receipts",
    icon: <FileOutlined />,
    label: <Link to="/receipts">Receipts</Link>,
  },
  {
    key: "requests",
    icon: <FormOutlined />,
    label: "Requests",
    children: [
      {
        key: "/maintenance-request",
        label: <Link to="/maintenance-request">Maintenance Request</Link>,
      },
      {
        key: "/moving-out-request",
        label: <Link to="/moving-out-request">Moving Out Request</Link>,
      },
    ],
  },
  {
    key: "/documents",
    icon: <FileOutlined />,
    label: <Link to="/documents">Documents</Link>,
  },
];

const Navbar = () => {
  const { pathname } = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      //Closed at first on a phone, the arrow opens and closes it
      breakpoint="md"
      onCollapse={setCollapsed}
      style={{
        overflow: "auto",
        height: "100vh",
        position: "sticky",
        top: 0,
        left: 0,
      }}
    >
      <div className="logo-container">
        <Avatar src={<HomeOutlined style={{ fontSize: "23px" }} />} />
        <Typography.Title level={3} className="logo">
          <Link to="/">ATP</Link>
        </Typography.Title>
      </div>
      <Menu
        theme="dark"
        mode="inline"
        items={menuItems}
        selectedKeys={[pathname]}
      />
    </Sider>
  );
};

export default Navbar;
