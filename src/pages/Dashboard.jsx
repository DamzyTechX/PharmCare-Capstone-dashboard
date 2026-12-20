
import {
  Package,
  Pill,
  AlertTriangle,
  CalendarClock,
  ArrowUpRight,
  Plus,
  Search,
  ClipboardList,
  RefreshCw,
} from 'lucide-react'

const overviewCards = [
  {
    title: 'Total Medicines',
    icon: Package,
    description: 'Medicines in your catalogue',
  },
  {
    title: 'Available Stock',
    icon: Pill,
    description: 'Units currently available',
  },
  {
    title: 'Low Stock',
    icon: AlertTriangle,
    description: 'Items requiring attention',
  },
  {
    title: 'Expiring Soon',
    icon: CalendarClock,
    description: 'Medicines approaching expiry',
  },
]

function Dashboard({ onNavigate }) {
  return (
    <div className="dashboard-content">

      <section className="welcome-section">
        <div>
          <p className="eyebrow">PHARMACY OVERVIEW</p>
          <h1>Welcome to your dashboard</h1>
          <p>Manage your medicines, inventory and pharmacy operations.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => onNavigate('Add Medicine')}
        >
          <Plus size={18} />
          Add Medicine
        </button>
      </section>

      <section className="connection-banner">
        <div className="connection-icon">
          <RefreshCw size={19} />
        </div>
        <div>
          <strong>Pharmacy data connection pending</strong>
          <p>
            Your dashboard is being prepared. Live pharmacy information
            will appear when the backend is connected.
          </p>
        </div>
      </section>

      <section className="stats-grid">
        {overviewCards.map((card) => {
          const Icon = card.icon

          return (
            <article className="stat-card" key={card.title}>
              <div className="stat-card-top">
                <div className="stat-icon green">
                  <Icon size={21} />
                </div>
                <span className="stat-placeholder">Awaiting data</span>
              </div>

              <p>{card.title}</p>
              <h2>—</h2>
              <span>{card.description}</span>
            </article>
          )
        })}
      </section>

      <section className="dashboard-grid">

        <div className="panel inventory-panel">
          <div className="panel-heading">
            <div>
              <h2>Medicine inventory</h2>
              <p>Your pharmacy medicine catalogue</p>
            </div>

            <button
              className="text-button"
              onClick={() => onNavigate('Medicine Inventory')}
            >
              View inventory <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="empty-state">
            <div className="empty-state-icon">
              <Package size={27} />
            </div>

            <h3>Inventory data will appear here</h3>

            <p>
              Connect your pharmacy data to view medicines,
              quantities, prices and availability.
            </p>

            <button
              className="secondary-button"
              onClick={() => onNavigate('Medicine Inventory')}
            >
              Open inventory
            </button>
          </div>
        </div>

        <div className="dashboard-side-column">

          <section className="panel">
            <div className="panel-heading">
              <div>
                <h2>Stock overview</h2>
                <p>Inventory status</p>
              </div>
              <Package size={19} />
            </div>

            <div className="small-empty-state">
              <Pill size={25} />
              <strong>No stock information yet</strong>
              <p>Stock summaries will appear when your inventory is connected.</p>
            </div>
          </section>

          <section className="panel quick-actions-panel">
            <div className="panel-heading">
              <div>
                <h2>Quick actions</h2>
                <p>Manage your pharmacy</p>
              </div>
            </div>

            <button
              className="quick-action"
              onClick={() => onNavigate('Add Medicine')}
            >
              <span className="quick-action-icon">
                <Plus size={18} />
              </span>
              <span>
                <strong>Add medicine</strong>
                <small>Add a medicine to your catalogue</small>
              </span>
              <ArrowUpRight size={16} />
            </button>

            <button
              className="quick-action"
              onClick={() => onNavigate('Medicine Inventory')}
            >
              <span className="quick-action-icon">
                <Search size={18} />
              </span>
              <span>
                <strong>Manage inventory</strong>
                <small>View and organise medicines</small>
              </span>
              <ArrowUpRight size={16} />
            </button>

            <button
              className="quick-action"
              onClick={() => onNavigate('Orders')}
            >
              <span className="quick-action-icon">
                <ClipboardList size={18} />
              </span>
              <span>
                <strong>View orders</strong>
                <small>Manage customer orders</small>
              </span>
              <ArrowUpRight size={16} />
            </button>
          </section>

        </div>
      </section>
    </div>
  )
}

export default Dashboard
