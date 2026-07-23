"use client";

import type { ReactNode } from "react";
import { IntroProvider } from "./intro-context";
import SmoothScroll from "./SmoothScroll";
import Preloader from "./Preloader";
import Cursor from "./Cursor";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <IntroProvider>
      <SmoothScroll />
      <Preloader />
      <Cursor />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </IntroProvider>
  );
}
