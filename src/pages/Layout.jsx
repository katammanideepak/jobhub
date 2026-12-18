
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useState } from "react";
import { Outlet } from "react-router-dom";

function Layout({ user, setUser }) {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleMore = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div>

      <Navbar
        user={user}
        onMenuClick={handleMore}
      />

      <div className="layout">

        {sidebarOpen && (
          <Sidebar setUser={setUser} />
        )}

        <main className="page-content">
          <Outlet context ={{user ,setUser}} />
        </main>

      </div>

    </div>
  );
}

export default Layout;