
import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Settings from './pages/settings'
import './index.css'

function App() {
  const [activePage, setActivePage] = useState('Overview')

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-area">
        {activePage === 'Overview' && (
          <Dashboard onNavigate={setActivePage} />
        )}

        {activePage === 'Settings' && (
          <Settings />
        )}

        {!['Overview', 'Settings'].includes(activePage) && (
          <div className="page-placeholder">
            <h2>{activePage}</h2>
            <p>This section is not connected yet.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
