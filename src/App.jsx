import './App.css'
import { HashRouter, Routes, Route } from 'react-router'
import Navigation from './components/Navigation'
import Home from './components/Home'
import MuseumPage from './components/MuseumPage'
import PaintingPage from './components/PaintingPage'
import Bookmarks from './components/Bookmarks'
import ErrorBoundary from './components/ErrorBoundary'
import Container from 'react-bootstrap/Container'

function App() {
  return (
    <HashRouter>
      <Navigation />
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
          <Route path="/museum/:id" element={<MuseumPage />} />
          <Route path="/painting/:id" element={<PaintingPage />} />
        </Routes>
      </ErrorBoundary>
      <footer className="bg-dark text-light py-4 mt-auto">
        <Container className="text-center">
          <p className="mb-0">&copy; 2025 Famous Paintings</p>
        </Container>
      </footer>
    </HashRouter>
  )
}

export default App
