"use client";
import { useEffect, useState } from "react";
import axios from "axios";

type Notification = {
  id: number;
  type: string;
  message: string;
  timestamp: string;
};

export default function Priority() {
  const [data, setData] = useState<Notification[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/notifications", {
        headers: { Authorization: "QkbpxH" },
      })
      .then((res) => setData(res.data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Priority Notifications</h2>
      {data.map((n) => (
        <div
          key={n.id}
          style={{
            border: "1px solid #ccc",
            marginTop: 10,
            padding: 10,
          }}
        >
          <h4>{n.type}</h4>
          <p>{n.message}</p>
        </div>
      ))}
    </div>
  );
}