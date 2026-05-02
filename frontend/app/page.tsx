"use client";
import { useEffect, useState } from "react";
import axios from "axios";

type Notification = {
  id: number;
  type: string;
  message: string;
  timestamp: string;
};

export default function Home() {
  const [data, setData] = useState<Notification[]>([]);
  const [seen, setSeen] = useState<number[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/notifications", {
        headers: { Authorization: "QkbpxH" },
      })
      .then((res) => setData(res.data));
  }, []);

  const markSeen = (id: number) => {
    setSeen([...seen, id]);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>All Notifications</h2>
      {data.map((n) => (
        <div
          key={n.id}
          onClick={() => markSeen(n.id)}
          style={{
            border: "1px solid #ccc",
            marginTop: 10,
            padding: 10,
            background: seen.includes(n.id) ? "#eee" : "#fff",
            cursor: "pointer",
          }}
        >
          <h4>{n.type}</h4>
          <p>{n.message}</p>
        </div>
      ))}
    </div>
  );
}