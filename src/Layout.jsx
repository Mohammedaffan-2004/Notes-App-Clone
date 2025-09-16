import React, { useState } from "react";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // default open

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="h-screen flex flex-col">
      {/* Header with toggle */}
      <Header toggleSidebar={toggleSidebar} />

      <div className="flex flex-1">
        {/* Sidebar */}
        <SideBar isCollapsed={!isSidebarOpen} />

        {/* Main content (shifts based on sidebar width) */}
        <main
          role="main"
          aria-label="Main Content"
          className={`flex-1 px-6 bg-gray-50 min-h-[40vh] transition-all duration-300  overflow-hidden hide-scrollbar ${
            isSidebarOpen ? "ml-60" : "ml-16"
          }`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
