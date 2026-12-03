import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/epilogue/600.css";
import "@fontsource/epilogue/700.css";
import "@fontsource/epilogue/800.css";
import { Suspense } from "react";

import { UtmVisitTracker } from "@/components/marketing/UtmVisitTracker";

import "../landing.css";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="landing-root">
      {/* Material Symbols used by landing MaterialIcon */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
        rel="stylesheet"
      />
      {children}
      <Suspense fallback={null}>
        <UtmVisitTracker />
      </Suspense>
    </div>
  );
}
