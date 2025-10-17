import React from 'react'
import { NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './App.css'
import apps from './data/apps'
import type { AppItem } from './types'
import { Link, useSearchParams } from 'react-router-dom'
import { isInstalled, installApp, loadInstalled, uninstallApp } from './utils/storage'
import toast from 'react-hot-toast'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

function Header() {
  const location = useLocation()
  return (
    <header className="app-header">
      <div className="container header-inner">
        <a href="#/" className="logo" aria-label="App logo - go home">AppFoundry</a>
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
            <li><a href="#/">Home</a></li>
            <li><a href="#/apps">Apps</a></li>
            <li><a href="#/installation">Installation</a></li>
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
          <a className="btn primary" href="#/apps">App Store</a>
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
  const [loading, setLoading] = React.useState(false)
  const [filtered, setFiltered] = React.useState(apps)
  React.useEffect(() => {
    setLoading(true)
    const id = setTimeout(() => {
      setFiltered(apps.filter((a) => a.title.toLowerCase().includes(query.toLowerCase())))
      setLoading(false)
    }, 300)
    return () => clearTimeout(id)
  }, [query])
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
        {loading ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--muted)' }}>Searching…</div>
        ) : filtered.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--muted)' }}>No App Found</div>
        ) : (
          filtered.map((a) => <AppCard key={a.id} app={a} />)
        )}
      </div>
    </div>
  )
}

function AppDetailsPage() {
  const { id } = useParams()
  const app = apps.find((a) => String(a.id) === String(id))
  const installed = app ? isInstalled(app.id) : false
  if (!app) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center' }}>App not found</div>
      </div>
    )
  }
  const handleInstall = () => {
    if (isInstalled(app.id)) return
    installApp(app)
    toast.success('Installed successfully')
  }
  return (
    <div className="container">
      <div className="card" style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 16 }}>
        <img src={app.image} alt={app.title} width={160} height={160} style={{ borderRadius: 16 }} />
        <div>
          <h2 style={{ marginTop: 0 }}>{app.title}</h2>
          <div style={{ color: 'var(--muted)' }}>{app.companyName}</div>
          <div style={{ marginTop: 8 }}>{app.downloads.toLocaleString()} downloads • {app.reviews.toLocaleString()} reviews • {app.ratingAvg.toFixed(1)}★</div>
          <button className="btn primary" disabled={installed} onClick={handleInstall} style={{ marginTop: 12 }}>
            {installed ? 'Installed' : 'Install'}
          </button>
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Reviews</h3>
        <div style={{ width: '100%', height: 220 }}>
          <ResponsiveContainer>
            <BarChart data={app.ratings} margin={{ left: 4, right: 4, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="name" stroke="var(--muted)" />
              <YAxis stroke="var(--muted)" />
              <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid rgba(255,255,255,0.1)', color: 'inherit' }} />
              <Bar dataKey="count" fill="url(#g)" radius={6} />
              <defs>
                <linearGradient id="g" x1="0" x2="1">
                  <stop offset="0%" stopColor="var(--brand)" />
                  <stop offset="100%" stopColor="var(--brand-2)" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Description</h3>
        <p style={{ color: 'var(--muted)' }}>{app.description}</p>
      </div>
    </div>
  )
}

function InstallationPage() {
  const [sort, setSort] = React.useState<'High-Low' | 'Low-High'>('High-Low')
  const map = loadInstalled()
  let list = Object.values(map)
  list.sort((a, b) => sort === 'High-Low' ? b.downloads - a.downloads : a.downloads - b.downloads)
  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <h2 style={{ margin: 0 }}>Your Installed Apps</h2>
        <select value={sort} onChange={(e) => setSort(e.target.value as any)} style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', background: 'var(--card)', color: 'inherit' }}>
          <option>High-Low</option>
          <option>Low-High</option>
        </select>
      </div>
      <div className="grid" style={{ marginTop: 16 }}>
        {list.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--muted)' }}>No apps installed</div>
        ) : (
          list.map((a) => (
            <div key={a.id} className="card">
              <div style={{ display: 'flex', gap: 12 }}>
                <img src={a.image} width={64} height={64} style={{ borderRadius: 12 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{a.title}</div>
                  <div style={{ color: 'var(--muted)', fontSize: 13 }}>{a.downloads.toLocaleString()} downloads</div>
                </div>
                <button className="btn" onClick={() => { uninstallApp(a.id); toast.success('Uninstalled'); location.reload() }}>Uninstall</button>
              </div>
            </div>
          ))
        )}
      </div>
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
  const location = useLocation()
  const [navigating, setNavigating] = React.useState(false)
  React.useEffect(() => {
    setNavigating(true)
    const id = setTimeout(() => setNavigating(false), 250)
    return () => clearTimeout(id)
  }, [location])
  return (
    <div className="app-root">
      <Header />
      <main className="app-main">
        {navigating && (
          <div style={{ textAlign: 'center', color: 'var(--muted)', marginBottom: 8 }}>Loading…</div>
        )}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/apps" element={<AppsPage />} />
          <Route path="/apps/:id" element={<AppDetailsPage />} />
          <Route path="/installation" element={<InstallationPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <Toaster position="top-right" />
    </div>
  )
}
