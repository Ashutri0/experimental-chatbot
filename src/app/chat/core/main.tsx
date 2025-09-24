"use client";
import React, { useState } from "react";
import HeaderSection from "./header";
import AsideSection from "./aside";
import AppBot from "./bot";

export default function MainSecton() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <AsideSection open={sidebarOpen} setOpen={setSidebarOpen} />

      <div className="flex-1 flex flex-col h-screen">
        <HeaderSection setOpen={setSidebarOpen} />
        <AppBot />
      </div>

      {sidebarOpen && (
        <div
          id="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 z-10 md:hidden"
        ></div>
      )}
    </>
  );
}
