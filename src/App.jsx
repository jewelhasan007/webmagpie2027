
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';

import Contact from './components/Contact';
import PricingPackages from './components/PricingPackages';
import Faq from './components/Faq';
import PrivacyPolicy from './components/PrivacyPolicy';
import Process from './components/Process';
import Resources from './components/Resources';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import PortfolioDetails from './components/PortfolioDetails';
import RouteLoader from './components/RouteLoader';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';

import About3 from './components/About3';


function App() {
  return (
    <BrowserRouter>
      <div className="">
          <RouteLoader /> 
        <Routes>

        
          <Route path="/" element={<Home />} />

           <Route path="/admin-dashboard" element={<AdminDashboard />} />
           <Route path="/admin-login" element={<AdminLogin />} />
           <Route path="/about" element={<About3 />} />
           <Route path="/contact" element={<Contact />} />
           <Route path="/pricing" element={<PricingPackages />} />
           <Route path="/faq" element={<Faq />} />
           <Route path="/privacy" element={<PrivacyPolicy />} />
           <Route path="/process" element={<Process />} />
           <Route path="/resources" element={<Resources />} />
           <Route path="/services" element={<Services />} />
           <Route path="/portfolio" element={<Portfolio />} />
           <Route path="/portfolio/:id" element={<PortfolioDetails />} />
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
