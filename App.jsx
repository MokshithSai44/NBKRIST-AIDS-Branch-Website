import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

/* 🔥 IMPORT BOTH LAYOUTS */
import DesktopLayout from "./layout/DesktopLayout";
import MobileLayout from "./layout/MobileLayout";

/* PAGES */
import Home from "./pages/Home";
import Events from "./pages/Events";
import Gallery from "./pages/Gallery";
import Notices from "./pages/Notices";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";

function App() {

  /* ===============================
     AUTO DEVICE DETECTION
  =============================== */
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 900);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* ===============================
     🔥 SCROLL TO TOP ON ROUTE CHANGE
     (Fixes mobile + desktop scroll issue)
  =============================== */
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant" // change to "smooth" if you want animation
    });
  }, [pathname]);

  /* 🔥 THIS IS THE MAGIC LINE */
  const Layout = isMobile ? MobileLayout : DesktopLayout;

  return (
    <Routes>
      <Route path="/" element={<Layout />}>

        {/* MAIN PAGES */}
        <Route index element={<Home />} />
        <Route path="events" element={<Events />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="notices" element={<Notices />} />
        <Route path="contact" element={<Contact />} />

        {/* ADMIN */}
        <Route path="admin-login" element={<AdminLogin />} />
        <Route path="admin" element={<Admin />} />

      </Route>
    </Routes>
  );
}

export default App;

