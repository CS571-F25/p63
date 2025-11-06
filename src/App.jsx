import './App.css'
import { HashRouter, Routes, Route } from 'react-router'
import Home from './components/Home' 
import More from './components/More' 

function App() {
  return <HashRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/more" element={<More />} />
    </Routes>
  </HashRouter>
}

export default App
