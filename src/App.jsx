import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import Header from "./components/Header"
import HeroGallery from "./components/HeroGallery"
import Footer from "./components/Footer"
import OmOss from "./pages/OmOss"
import Meny from "./pages/Meny"

function Home() {
  return <HeroGallery />
}

function AppContent() {
  const location = useLocation()
  const isHomePage = location.pathname === "/"

  return (
    <div className={`site-shell ${isHomePage ? "home" : ""}`}>
      <div className="background-layer">
        <img src="/images/mobile-bg.jpg" alt="" className="background-image" />
        <div className="background-overlay" />
      </div>

      <Header />

      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/om-oss" element={<OmOss />} />
          <Route path="/meny" element={<Meny />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App