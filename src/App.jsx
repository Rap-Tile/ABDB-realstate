import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import ProjectDetail from "./components/ProjectDetail";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import TeamSection from "./components/TeamSection";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import WhatsAppButton from "./components/WhatsAppButton";

// 👇 ScrollToTop import kiya
import ScrollToTop from "./components/ScrollToTop";

const App = () => {
  return (
    <Router>
      <ToastContainer />

      {/* 👇 yaha rakha — Router ke andar, Routes ke upar */}
      <ScrollToTop smooth={true} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <About />
              <Projects />
              <Testimonials />
              <Contact />
              <TeamSection />
              <Footer />
              <WhatsAppButton message="Hi! I want to know more about your projects!" />
            </>
          }
        />
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </Router>
  );
};

export default App;
