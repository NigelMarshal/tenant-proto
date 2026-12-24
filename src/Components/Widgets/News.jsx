import React, { useEffect, useState } from "react";
import { Alert, List, Typography } from "antd";
import { sampleNews } from "./sampleNews";

const News = () => {
  //Live news only with "npm start" and a key in .env, see vite.config.js
  const isLive = import.meta.env.LIVE_NEWS;
  const [newsFeed, setNewsFeed] = useState(isLive ? [] : sampleNews);
  const [isLoading, setIsLoading] = useState(isLive);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    if (!isLive) return;
    fetch("/api/news?q=Dubai&lang=en&page=1&page_size=9")
      .then((response) => {
        if (!response.ok) throw new Error(`News answered ${response.status}`);
        return response.json();
      })
      .then((response) => setNewsFeed(response.articles ?? []))
      .catch((err) => {
        console.error(err);
        setHasFailed(true);
      })
      .finally(() => setIsLoading(false));
  }, [isLive]);

  return (
    <>
      <Typography.Title
        level={1}
        style={{ padding: "1rem", fontWeight: "700" }}
      >
        Top News in Dubai
      </Typography.Title>
      {hasFailed ? (
        <Alert
          type="error"
          showIcon
          message="The news could not be loaded. Please try again later."
        />
      ) : (
        <List
          itemLayout="vertical"
          size="large"
          loading={isLoading}
          pagination={{
            pageSize: 3,
          }}
          dataSource={newsFeed}
          renderItem={(item) => (
            <List.Item
              key={item._id}
              extra={
                item.media && (
                  <img width={150} height={100} alt="" src={item.media} />
                )
              }
            >
              <List.Item.Meta
                title={
                  item.link ? (
                    <a
                      href={item.link}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )
                }
                description={item.published_date}
              />
              {item.summary}
            </List.Item>
          )}
        />
      )}
    </>
  );
};

export default News;
