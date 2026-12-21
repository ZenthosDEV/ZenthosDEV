'use client'

import { useEffect, useState } from "react";

const API_URL = "https://counter.apex-cloud.workers.dev";

const VisitCounter = () => {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    const incrementView = async () => {
      await fetch(`${API_URL}/inc`, { method: "POST" });
      const res = await fetch(`${API_URL}/get`, { method: "GET" });
      const data = await res.json();
      setViews(data.views);
    };

    incrementView();
  }, []);

  return (
    <code className="inline-block rounded-lg bg-red-500/20 px-4 py-2 font-mono text-base text-red-400">
      Visitors : {views !== null ? views : "Loading..."}
    </code>
  );
};

export default VisitCounter;
