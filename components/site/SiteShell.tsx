"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { IntroProvider } from "./intro-context";
import SmoothScroll from "./SmoothScroll";
import Preloader from "./Preloader";
import Cursor from "./Cursor";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isInternshipPage = pathname === "/internship";

  return (
    <IntroProvider initialDone={isInternshipPage}>
      <SmoothScroll />
      {!isInternshipPage && <Preloader />}
      <Cursor />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </IntroProvider>
  );
}
