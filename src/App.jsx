import './App.css'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './components/Home'
import MuseumPage from './components/MuseumPage'
import PaintingPage from './components/PaintingPage'
import Bookmarks from './components/Bookmarks'
import About from './components/About'
import ErrorBoundary from './components/ErrorBoundary'
import Footer from './components/Footer'

function AppContent() {
  const location = useLocation();
  return (
    <>
      <Navigation />
      <ErrorBoundary key={location.pathname}>
        <Routes location={location} key={location.key}>
          <Route path="/" element={<Home />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
          <Route path="/about" element={<About />} />
          <Route path="/museum/:id" element={<MuseumPage />} />
          <Route path="/painting/:id" element={<PaintingPage />} />
        </Routes>
      </ErrorBoundary>
      <Footer />
    </>
  );
}

function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  )
}

export default App
