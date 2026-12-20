import { useEffect, useMemo, useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Settings from './pages/settings'
import MedicinePages from './pages/MedicinePages'
import { OrdersPage, HelpSupportPage } from './pages/OperationsPages'
import './index.css'

const STORAGE_KEY = 'pharmcare-medicines'

function readMedicines() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [medicines, setMedicines] = useState(readMedicines)
  const [editingMedicine, setEditingMedicine] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(medicines))
  }, [medicines])

  const currency = useMemo(() => {
    try {
      const settings = JSON.parse(localStorage.getItem('pharmcare-settings') || '{}')
      return settings.preferences?.currency || 'NGN'
    } catch {
      return 'NGN'
    }
  }, [activePage])

  const navigate = (page) => {
    setActivePage(page)
    if (page !== 'Add Medicine') setEditingMedicine(null)
  }

  const saveMedicine = (medicine) => {
    setMedicines(current => {
      const exists = current.some(item => item.id === medicine.id)
      return exists
        ? current.map(item => item.id === medicine.id ? medicine : item)
        : [medicine, ...current]
    })
    setEditingMedicine(null)
    setActivePage('Medicine Inventory')
  }

  const editMedicine = (medicine, page = 'Add Medicine') => {
    setEditingMedicine(medicine)
    setActivePage(page)
  }

  const removeMedicine = (id) => {
    setMedicines(current => current.filter(item => item.id !== id))
  }

  const updatePrice = (id, price) => {
    setMedicines(current => current.map(item =>
      item.id === id ? { ...item, price: Number(price), updatedAt: new Date().toISOString() } : item
    ))
  }

  const updateStock = (id, quantity) => {
    setMedicines(current => current.map(item =>
      item.id === id ? { ...item, quantity: Number(quantity) } : item
    ))
  }

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} onNavigate={navigate} />
      <main className="main-area">
        {activePage === 'Overview' && (
          <Dashboard medicines={medicines} currency={currency} onNavigate={navigate} />
        )}
        {['Medicine Inventory', 'Add Medicine', 'Price Management'].includes(activePage) && (
          <MedicinePages
            page={activePage}
            medicines={medicines}
            currency={currency}
            editingMedicine={editingMedicine}
            onSave={saveMedicine}
            onEdit={editMedicine}
            onRemove={removeMedicine}
            onUpdatePrice={updatePrice}
            onUpdateStock={updateStock}
            onNavigate={navigate}
          />
        )}
        {activePage === 'Settings' && <Settings />}
        {activePage === 'Orders' && <OrdersPage />}
        {activePage === 'Help & Support' && <HelpSupportPage />}
        {!['Overview', 'Medicine Inventory', 'Add Medicine', 'Price Management', 'Settings', 'Orders', 'Help & Support'].includes(activePage) && (
          <div className="page-placeholder">
            <h2>{activePage}</h2>
            <p>This section will be connected as its functionality is developed.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
