import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import AdminSidebar from "./scene/global/AdminSidebar";
import AdminTopbar from "./scene/global/AdminTopbar";
import Dashboard from "./scene/dashboard";
import Profile from "./scene/profile";
import Owners from "./scene/owners";
import CarList from "./scene/carlist";
import RentalReports from "./scene/rentalreports";
import Settings from "./scene/settings";
import Logout from "./scene/logout";

const pageTitles = {
  "/": "Dashboard Overview",
  "/profile": "Profile",
  "/owners": "Owners",
  "/carlist": "CarList",
  "/rentalreports": "RentalReports",
  "/settings": "Settings",
  "/logout": "Logout",
};

// Dashboard Cards Component


function App() {
  const location = useLocation();
  const [pageTitle, setPageTitle] = useState("Dashboard Overview");

  useEffect(() => {
    setPageTitle(pageTitles[location.pathname] || "Dashboard Overview");
  }, [location.pathname]);

  return (
    <div className="flex h-screen">
      <AdminSidebar />
      <main className="flex-grow overflow-auto">
        <AdminTopbar pageTitle={pageTitle} />
        <div className="p-6">
          
      
          

          {/* Page Content */}
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/owners" element={<Owners />} />
            <Route path="/carlist" element={<CarList />} />
            <Route path="/rentalreports" element={<RentalReports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/logout" element={<Logout />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;

