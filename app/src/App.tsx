import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './App.css'
import apps from './data/apps'
import type { AppItem } from './types'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { isInstalled, installApp } from './utils/storage'
import toast from 'react-hot-toast'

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

function AppCard({ app }: { app: AppItem }) {
  return (
    <Link to={`/apps/${app.id}`} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{ display: 'flex', gap: 12 }}>
        <img src={app.image} alt={app.title} width={64} height={64} style={{ borderRadius: 12 }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700 }}>{app.title}</div>
          <div style={{ color: 'var(--muted)', fontSize: 13 }}>{app.downloads.toLocaleString()} downloads • {app.ratingAvg.toFixed(1)}★</div>
        </div>
      </div>
    </Link>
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
      <section className="grid" style={{ marginTop: 24 }}>
        <div className="card"><div style={{fontSize:24, fontWeight:800}}>28.6M</div><div style={{color:'var(--muted)'}}>Active Users</div></div>
        <div className="card"><div style={{fontSize:24, fontWeight:800}}>900K+</div><div style={{color:'var(--muted)'}}>Reviews</div></div>
        <div className="card"><div style={{fontSize:24, fontWeight:800}}>122+</div><div style={{color:'var(--muted)'}}>Countries</div></div>
        <div className="card"><div style={{fontSize:24, fontWeight:800}}>4.6★</div><div style={{color:'var(--muted)'}}>Avg Rating</div></div>
      </section>
      <section style={{ marginTop: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>Trending Apps</h3>
          <Link to="/apps" className="btn">Show All</Link>
        </div>
        <div className="grid">
          {apps.slice(0, 8).map((a) => (
            <AppCard key={a.id} app={a} />
          ))}
        </div>
      </section>
    </div>
  )
}

function AppsPage() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const filtered = apps.filter((a) => a.title.toLowerCase().includes(query.toLowerCase()))
  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ margin: 0 }}>All Applications</h2>
          <div style={{ color: 'var(--muted)' }}>{apps.length} apps available</div>
        </div>
        <input
          placeholder="Search apps..."
          value={query}
          onChange={(e) => setParams({ q: e.target.value })}
          style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', background: 'var(--card)', color: 'inherit', minWidth: 240 }}
        />
      </div>
      <div style={{ marginTop: 16 }} className="grid">
        {filtered.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--muted)' }}>No App Found</div>
        ) : (
          filtered.map((a) => <AppCard key={a.id} app={a} />)
        )}
      </div>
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
