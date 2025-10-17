import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './App.css'

function Header() {
  const location = useLocation()
  return (
    <header className="app-header">
      <div className="container header-inner">
        <a href="/" className="logo" aria-label="App logo - go home">AppFoundry</a>
        <nav aria-label="Main Navigation">
          <NavLink to="/" className={({ isActive }) => isActive || location.pathname === '/' ? 'nav-link active' : 'nav-link'}>Home</NavLink>
          <NavLink to="/apps" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Apps</NavLink>
          <NavLink to="/installation" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Installation</NavLink>
        </nav>
        <a className="btn primary" href="https://github.com/Saiful-104" target="_blank" rel="noreferrer">Contribute</a>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="app-footer">
      <div className="container footer-grid">
        <div>
          <div className="logo">AppFoundry</div>
          <p>We build productive apps. Crafted with React + Vite.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/apps">Apps</a></li>
            <li><a href="/installation">Installation</a></li>
          </ul>
        </div>
        <div>
          <h4>Follow</h4>
          <ul>
            <li><a href="https://github.com/Saiful-104" target="_blank" rel="noreferrer">GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} AppFoundry</div>
    </footer>
  )
}

function HomePage() {
  return (
    <div className="container">
      <section className="banner">
        <h1>We Build Productive Apps</h1>
        <p>Trusted by millions. Explore our curated app store.</p>
        <div className="cta">
          <a className="btn primary" href="/apps">App Store</a>
          <a className="btn" href="https://play.google.com" target="_blank" rel="noreferrer">Play Store</a>
        </div>
      </section>
    </div>
  )
}

function AppsPage() {
  return (
    <div className="container">
      <h2>All Apps</h2>
      <p>Coming soon...</p>
    </div>
  )
}

function InstallationPage() {
  return (
    <div className="container">
      <h2>My Installation</h2>
      <p>Coming soon...</p>
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="container">
      <h2>404 - Page Not Found</h2>
      <a className="btn" href="/">Go Home</a>
    </div>
  )
}

export default function App() {
  return (
    <div className="app-root">
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/apps" element={<AppsPage />} />
          <Route path="/installation" element={<InstallationPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <Toaster position="top-right" />
    </div>
  )
}
