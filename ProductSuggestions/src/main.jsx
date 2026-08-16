import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./index.css"
import Getdata from './Getdata.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Getdata />
  </StrictMode>,
)
