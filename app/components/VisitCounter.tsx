'use client'

import { useEffect, useState } from "react";

const API_URL = "https://counter.apex-cloud.workers.dev";

const VisitCounter = () => {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const incrementView = async () => {
      try {
        await fetch(`${API_URL}/inc`, { method: "POST", signal: controller.signal });
        const res = await fetch(`${API_URL}/get`, { method: "GET", signal: controller.signal });
        if (!res.ok) return;
        const data = await res.json();
        setViews(data.views);
      } catch {
        // Ignore abort or transient network errors
      }
    };

    incrementView();
    return () => controller.abort();
  }, []);

  return (
    <code className="inline-block rounded-md bg-red-500/20 px-3 py-1.5 font-mono text-base text-red-400">
      Visitors : {views !== null ? views : "Loading..."}
    </code>
  );
};

export default VisitCounter;
