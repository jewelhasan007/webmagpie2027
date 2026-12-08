import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar4 from './components/Navbar4.jsx'
import Navbar5 from './components/Navbar5.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
<Navbar4 />
  {/* <Navbar5></Navbar5> */}
    
    <App />
  </StrictMode>,
)
