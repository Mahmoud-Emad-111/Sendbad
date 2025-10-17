import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Home from './component/Home/Home';
import ConsultationForm from './component/Consult/Consult';

function App() {
  const [count, setCount] = useState(0)

  return (
 <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="consult" element={<ConsultationForm />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
