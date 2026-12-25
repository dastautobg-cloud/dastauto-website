import React, { Suspense } from "react";
import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import FloatingActions from "./FloatingActions";
import PageMeta from "./PageMeta";

export default function Layout() {
  return (
    <div className="min-h-screen overflow-hidden bg-background text-foreground">
      <PageMeta />
      <NavBar />
      <main className="pt-[72px]">
        <Suspense fallback={<div className="min-h-screen" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}