import { useState } from 'react'
import { ThemeProvider } from './contexts/ThemeContext.jsx'
import { RegionProvider } from './contexts/RegionContext.jsx'
import { Sidebar } from './components/layout/Sidebar.jsx'
import { TopBar } from './components/layout/TopBar.jsx'

import { Overview }     from './pages/Overview.jsx'
import { Brands }       from './pages/Brands.jsx'
import { Business }     from './pages/Business.jsx'
import { Subsystems }   from './pages/Subsystems.jsx'
import { Technologies } from './pages/Technologies.jsx'
import { PMSummary }    from './pages/PMSummary.jsx'
import { BASummary }    from './pages/BASummary.jsx'

const PAGES = {
  overview:     <Overview />,
  brands:       <Brands />,
  business:     <Business />,
  subsystems:   <Subsystems />,
  technologies: <Technologies />,
  'pm-summary': <PMSummary />,
  'ba-summary': <BASummary />,
}

function AppInner() {
  const [activePage, setActivePage] = useState('overview')

  const handleNavigate = (id) => setActivePage(id)

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={handleNavigate} />
      <div className="main-content">
        <TopBar activePage={activePage} onNavigate={handleNavigate} />
        <main className="page-body">
          {PAGES[activePage] || <Overview />}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <RegionProvider>
        <AppInner />
      </RegionProvider>
    </ThemeProvider>
  )
}
