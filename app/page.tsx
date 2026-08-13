"use client";

import dynamic from "next/dynamic";

const App = dynamic(() => import("../src/App"), {
  ssr: false,
  loading: () => (
    <main dir="rtl" style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
      در حال آماده‌سازی PulseNova…
    </main>
  ),
});

export default function Home() {
  return <App />;
}
