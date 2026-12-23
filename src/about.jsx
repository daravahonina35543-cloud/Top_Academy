import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import About from '../src/pages/AboutPage'

createRoot(document.getElementById('about-root')).render(
    <StrictMode>
        <About />
    </StrictMode>
)