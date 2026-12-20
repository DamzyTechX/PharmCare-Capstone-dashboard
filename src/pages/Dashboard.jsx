import {
  Package, Pill, AlertTriangle, CalendarClock, ArrowUpRight,
  Plus, Search, ClipboardList, Tags
} from 'lucide-react'

const money = (amount, currency) => new Intl.NumberFormat('en-NG', {
  style: 'currency', currency, maximumFractionDigits: 2,
}).format(Number(amount || 0))

function Dashboard({ medicines, currency, onNavigate }) {
  const totalStock = medicines.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
  const lowStock = medicines.filter(item => Number(item.quantity) <= Number(item.lowStockAt || 10))
  const soon = medicines.filter(item => {
    if (!item.expiryDate) return false
    const days = (new Date(item.expiryDate) - new Date()) / 86400000
    return days >= 0 && days <= 90
  })
  const cards = [
    { title: 'Total Medicines', value: medicines.length, description: 'Medicines in your catalogue', icon: Package },
    { title: 'Available Stock', value: totalStock.toLocaleString(), description: 'Units currently available', icon: Pill },
    { title: 'Low Stock', value: lowStock.length, description: 'Items requiring attention', icon: AlertTriangle },
    { title: 'Expiring Soon', value: soon.length, description: 'Within the next 90 days', icon: CalendarClock },
  ]

  return (
    <div className="dashboard-content">
      <section className="welcome-section">
        <div>
          <p className="eyebrow">PHARMACY OVERVIEW</p>
          <h1>Welcome to your dashboard</h1>
          <p>Manage your medicines, inventory and pharmacy operations.</p>
        </div>
        <button className="primary-button" onClick={() => onNavigate('Add Medicine')}>
          <Plus size={18} /> Add Medicine
        </button>
      </section>

      <section className="stats-grid">
        {cards.map(({ title, value, description, icon: Icon }) => (
          <article className="stat-card" key={title}>
            <div className="stat-card-top">
              <div className="stat-icon green"><Icon size={21} /></div>
            </div>
            <p>{title}</p>
            <h2>{value}</h2>
            <span>{description}</span>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">
        <div className="panel inventory-panel">
          <div className="panel-heading">
            <div><h2>Medicine inventory</h2><p>Your latest medicines</p></div>
            <button className="text-button" onClick={() => onNavigate('Medicine Inventory')}>
              View inventory <ArrowUpRight size={16} />
            </button>
          </div>
          {medicines.length ? (
            <div className="dashboard-medicine-list">
              {medicines.slice(0, 5).map(item => (
                <div className="dashboard-medicine-row" key={item.id}>
                  <div className="medicine-avatar"><Pill size={19} /></div>
                  <div className="dashboard-medicine-name">
                    <strong>{item.name}</strong>
                    <span>{item.strength || item.category || 'Medicine'}</span>
                  </div>
                  <div className="dashboard-medicine-stock">
                    <strong>{item.quantity} units</strong>
                    <span>{money(item.price, currency)}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon"><Package size={27} /></div>
              <h3>Your inventory is ready</h3>
              <p>Add your first medicine to start managing stock, prices and expiry dates.</p>
              <button className="secondary-button" onClick={() => onNavigate('Add Medicine')}>
                <Plus size={16} /> Add your first medicine
              </button>
            </div>
          )}
        </div>

        <div className="dashboard-side-column">
          <section className="panel">
            <div className="panel-heading">
              <div><h2>Stock overview</h2><p>Inventory status</p></div>
              <Package size={19} />
            </div>
            <div className="stock-summary">
              <div><span>Healthy stock</span><strong>{medicines.length - lowStock.length}</strong></div>
              <div><span>Low stock</span><strong className="stock-warning">{lowStock.length}</strong></div>
              <div><span>Expiring soon</span><strong>{soon.length}</strong></div>
            </div>
          </section>
          <section className="panel quick-actions-panel">
            <div className="panel-heading"><div><h2>Quick actions</h2><p>Manage your pharmacy</p></div></div>
            <button className="quick-action" onClick={() => onNavigate('Add Medicine')}>
              <span className="quick-action-icon"><Plus size={18} /></span>
              <span><strong>Add medicine</strong><small>Add a medicine to your catalogue</small></span>
              <ArrowUpRight size={16} />
            </button>
            <button className="quick-action" onClick={() => onNavigate('Medicine Inventory')}>
              <span className="quick-action-icon"><Search size={18} /></span>
              <span><strong>Manage inventory</strong><small>Edit details and update stock</small></span>
              <ArrowUpRight size={16} />
            </button>
            <button className="quick-action" onClick={() => onNavigate('Price Management')}>
              <span className="quick-action-icon"><Tags size={18} /></span>
              <span><strong>Update prices</strong><small>Review and change selling prices</small></span>
              <ArrowUpRight size={16} />
            </button>
            <button className="quick-action" onClick={() => onNavigate('Orders')}>
              <span className="quick-action-icon"><ClipboardList size={18} /></span>
              <span><strong>View orders</strong><small>Manage customer orders</small></span>
              <ArrowUpRight size={16} />
            </button>
          </section>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
