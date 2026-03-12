import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Lodges from "./pages/Lodges";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import LodgeDetails from "./pages/LodgeDetails";
import Signup from "./pages/Signup";
import CSignup from "./pages/CSignup";
import CLogin from "./pages/CLogin";
import CDashboard from "./pages/CDashboard";
import SDashboard from "./pages/SDashboard";
import Inspection from "./pages/Inspection";
import Listing from "./pages/Listing";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lodges" element={<Lodges />} />
        <Route path="/results" element={<Lodges />} />
        <Route path="/lodgedetails" element={<LodgeDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/csignup" element={<CSignup />} />
        <Route path="/clogin" element={<CLogin />} />
        <Route path="/cdashboard" element={<CDashboard />} />
        <Route path="/sdashboard" element={<SDashboard />} />
        <Route path="/inspection" element={<Inspection />} />
        <Route path="/listing" element={<Listing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;