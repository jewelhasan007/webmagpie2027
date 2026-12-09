
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import About from './components/About';
import Contact from './components/Contact';
import PricingPackages from './components/PricingPackages';
import Faq from './components/Faq';
import PrivacyPolicy from './components/PrivacyPolicy';
import Process from './components/Process';


function App() {
  return (
    <BrowserRouter>
      <div className="">
        <Routes>
          <Route path="/" element={<Home />} />
           <Route path="/about" element={<About />} />
           <Route path="/contact" element={<Contact />} />
           <Route path="/pricing" element={<PricingPackages />} />
           <Route path="/faq" element={<Faq />} />
           <Route path="/privacy" element={<PrivacyPolicy />} />
           <Route path="/process" element={<Process />} />
   
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
