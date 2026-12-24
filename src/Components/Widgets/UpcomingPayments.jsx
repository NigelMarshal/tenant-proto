import React from "react";
import { ScheduleOutlined, CalendarTwoTone } from "@ant-design/icons";
import { Button, Card, Typography, Progress } from "antd";
import moment from "moment";

//Sample data: the rent is due on the 20th of each month
const nextRentDate = (today) => {
  const dueDate = today.clone().date(20);
  return dueDate.isBefore(today) ? dueDate.add(1, "month") : dueDate;
};

const daysAway = (days) => {
  if (days === 0) return "today";
  return days === 1 ? "1 day away" : `${days} days away`;
};

const UpcomingPayments = () => {
  const today = moment().startOf("day");
  const dueDate = nextRentDate(today);
  return (
    <div className="site-card-border-less-wrapper">
      <Card
        title="Upcoming Payments"
        bordered={true}
        actions={[
          <Button
            key="AddToCalendar"
            type="text"
            href="https://www.google.com/calendar/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Google Calendar"
            icon={<CalendarTwoTone style={{ fontSize: "23px" }} />}
          />,
        ]}
      >
        <Card.Meta
          avatar={<ScheduleOutlined style={{ fontSize: "23px" }} />}
          title="Your next rent payment is due on:"
        />
        <Typography.Paragraph
          type="warning"
          style={{ paddingTop: "1rem", fontWeight: "500" }}
        >
          {dueDate.format("MMMM Do YYYY")} (
          {daysAway(dueDate.diff(today, "days"))})
        </Typography.Paragraph>
        <div style={{ maxWidth: 200 }}>
          <Progress percent={85} size="small" aria-label="Rent paid" />
          <p>1 rent payment installment left</p>
        </div>
      </Card>
    </div>
  );
};

export default UpcomingPayments;
