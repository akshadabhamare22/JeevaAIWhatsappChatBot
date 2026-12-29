
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import Features from "./sections/Features";
import HowItWorks from "./sections/HowItWorks";
import Demo from "./sections/Demo";
import AdminPanel from "./sections/AdminPanel";
import Pricing from "./sections/Pricing";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <Demo />
      <AdminPanel />
      <Pricing />
      <Contact />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/privacy-policy"
        element={
          <>
            <Navbar />
            <PrivacyPolicy />
            <Footer />
          </>
        }
      />

      <Route
        path="/terms-and-conditions"
        element={
          <>
            <Navbar />
            <TermsConditions />
            <Footer />
          </>
        }
      />
    </Routes>
  );
}

export default App;
