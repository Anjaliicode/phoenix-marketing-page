import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import FAQ from './components/FAQ';
import LandingPage from './components/LandingPage';
import Navbar from './components/Navbar'
import Footer from './components/Footer';



const icons = {
  appleicon: "/apple-touch-icon.webp",
  favicon: "/favicon.ico",
  icon: "/favicon.ico",
};


function App() {
  return (
    <Router>
     <Navbar/>
      <div style={{ width: "100%" }}>
        <Routes>
          <Route path="/" element={<LandingPage/>} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/faq" element={<FAQ />} />
         
        </Routes>
      </div>
      <Footer/>
    </Router>
  );
}

export default App;
