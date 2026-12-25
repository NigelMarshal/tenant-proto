import React from "react";
import { HomeTwoTone } from "@ant-design/icons";
import { Card } from "antd";
const PropertyStats = () => {
  return (
    <div className="site-card-border-less-wrapper">
      <Card title="About your Home " bordered={true}>
        <Card.Meta
          avatar={<HomeTwoTone style={{ fontSize: "23px" }} />}
          title="Property Stats"
        />
        <div className="property-stats">
          <p>Property Type: Studio</p>
          <p>Property Size: 839 sqft / 78 sqm </p>
          <p>Location: Sample Street 1</p>
          <p>Ejari Number: 000000000EJ</p>
          <p>Makani Number: 0000000000</p>
          <p>Cost: 90,000 AED (Cheque)</p>
        </div>
      </Card>
    </div>
  );
};

export default PropertyStats;
