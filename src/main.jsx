import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar6 from './components/Navbar6.jsx'
import Footer from './components/Footer.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar6></Navbar6>
    <App />
    <Footer></Footer>
  </StrictMode>,
)
