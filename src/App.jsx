import { Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import AboutUs from "./Pages/AboutUs";
import Works from "./Pages/Works";
import Career from "./Pages/Career";
import ContactUs from "./Pages/ContactUs";
import Blog from "./Pages/Blog";
import Navbar from "./Components/Navbar";
import ReactLenis, { useLenis } from "lenis/react";
import CareerPage from "./Pages/CareerPage";
import TeamDetails from "./Pages/TeamDetails";
import { AnimatePresence } from "framer-motion";
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import BlogInner from "./Pages/BlogInner";
import { useEffect } from "react";
import ServicePage from "./Pages/ServicePage";
import OurWorksDetails from "./Pages/OurWorksDetails";
import { initGA, logPageView } from "./analytics";

function App() {
  const lenis = useLenis();
  const location = useLocation();
  const background = location.pathname === "/" ? "transparent" : "bg-blue";
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }, [location.pathname]);
  useEffect(() => {
    initGA();
    logPageView(location.pathname + location.search);
  }, []);

  useEffect(() => {
    logPageView(location.pathname + location.search);
  }, [location]);
  return (
    <div>
      <ReactLenis root>
        <Navbar background={background} />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about_us" element={<AboutUs />} />
            <Route path="/our_work" element={<Works />} />
            <Route path="/our_works/:workId" element={<OurWorksDetails />} />
            <Route path="/services" element={<ServicePage />} />
            <Route path="/privacy_policy" element={<PrivacyPolicy />} />
            <Route path="/career" element={<Career />} />
            <Route path="/career/:career/:careerId" element={<CareerPage />} />
            <Route path="/about_us/team/:teamId" element={<TeamDetails />} />
            <Route path="/contact_us" element={<ContactUs />} />
            <Route path="/blogs" element={<Blog />} />
            <Route path="/blogs/:blogId" element={<BlogInner />} />
          </Routes>
        </AnimatePresence>
      </ReactLenis>
    </div>
  );
}

export default App;
