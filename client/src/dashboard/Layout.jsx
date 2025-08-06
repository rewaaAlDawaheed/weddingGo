import React from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import { SidebarProvider } from "./context/SidebarContext";

function Layout({ children }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar />
        <div className="flex-1 flex flex-col md:ms-80">
          {/* Header */}
          <Header />
          {/* Page Content */}
          <main className="flex-1 md:p-8 p-4">
            {/* Main content area */}
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default Layout;
