import React from "react";
import { Table, Tag, Typography } from "antd";
import moment from "moment";

const Receipts = () => {
  //Convert to locale readable currency value
  const currencyConverter = (number) => {
    return new Intl.NumberFormat("en-AE", {
      style: "currency",
      currency: "AED",
    }).format(number);
  };

  //Convert to numeric to prevent false positives when sorting by order
  const currencyToNumber = (currencyValue) => {
    return Number(currencyValue.replace(/(^AED|,)/g, ""));
  };
  const columns = [
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Notes",
      dataIndex: "notes",
      key: "notes",
    },
    {
      title: "Type",
      key: "tags",
      dataIndex: "tags",
      filters: [
        {
          text: "Rent",
          value: "rent",
        },
        {
          text: "Maintenance",
          value: "maintenance",
        },
      ],
      filterSearch: true,
      onFilter: (value, record) => record.tags == value,
      width: "30%",
      //Set conditional styles for tags
      render: (tags) => (
        <>
          {tags.map((tag) => {
            let color = "geekblue";
            if (tag === "maintenance") {
              color = "volcano";
            }
            return (
              <Tag variant="outlined" color={color} key={tag}>
                {tag.toUpperCase()}
              </Tag>
            );
          })}
        </>
      ),
    },
    {
      title: "Cost",
      dataIndex: "cost",
      fixed: "right",
      sorter: (a, b) => {
        return currencyToNumber(a.cost) - currencyToNumber(b.cost);
      },
    },
  ];

  const data = [
    {
      key: "1",
      date: `${moment("20220704").format("MMMM Do YYYY")}`,
      notes: "Paid from checking account",
      tags: ["rent"],
      cost: `${currencyConverter(4560)}`,
    },
    {
      key: "2",
      date: `${moment("20220903").format("MMMM Do YYYY")}`,
      notes: "Water heater burst. Not covered under contract",
      tags: ["maintenance"],
      cost: `${currencyConverter(12345)}`,
    },
    {
      key: "3",
      date: `${moment("20221108").format("MMMM Do YYYY")}`,
      notes: "Used 4th cheque for this quarter",
      tags: ["rent"],
      cost: `${currencyConverter(6850)}`,
    },
  ];

  return (
    <>
      <Typography.Title level={1} style={{ padding: "1rem" }}>
        Receipts
      </Typography.Title>
      <Table
        columns={columns}
        dataSource={data}
        //On a phone the table scrolls sideways and the cost stays in view
        scroll={{ x: 560 }}
        tableLayout="auto"
        style={{ padding: "1rem" }}
      />
    </>
  );
};

export default Receipts;
