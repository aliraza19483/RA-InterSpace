"use client";

import { useState } from "react";
import SplashScreen from "@/components/SplashScreen";
import LandingPage from "@/components/LandingPage";

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <main className="relative min-h-screen">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <LandingPage />
    </main>
  );
}
