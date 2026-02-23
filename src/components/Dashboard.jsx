import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useState } from "react";

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();

  const isMapView = location.pathname.includes("/map2d") || location.pathname.includes("/map3d");
  return (
    <div className="min-h-screen bg-blue-gray-50/50">
      <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
      <div className={`${isSidebarOpen ? "xl:ml-72" : "w-full"} ${isMapView ? "w-full h-full" : ""}`}>
        {!isMapView && <Navbar />}
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
