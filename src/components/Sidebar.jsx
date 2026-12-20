
import {
  LayoutDashboard,
  Package,
  Plus,
  Tags,
  ClipboardList,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  ChevronDown,
} from 'lucide-react'

const menuItems = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Medicine Inventory', icon: Package },
  { name: 'Add Medicine', icon: Plus },
  { name: 'Price Management', icon: Tags },
  { name: 'Orders', icon: ClipboardList },
]

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">

      {/* PharmCare Plus Symbol */}
      <div className="sidebar-logo">
        <div className="sidebar-brand-symbol">
          <Plus size={38} strokeWidth={3} />
        </div>
      </div>

      {/* Pharmacy Profile */}
      <div className="pharmacy-profile">
        <div className="profile-avatar">
          <Plus size={24} strokeWidth={2.5} />
        </div>

        <div className="profile-details">
          <strong>My Pharmacy</strong>
          <span>Pharmacy Account</span>
        </div>

        <ChevronDown className="profile-chevron" size={17} />
      </div>

      <p className="sidebar-label">MAIN MENU</p>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? 'active' : ''
              }`}
              onClick={() => onNavigate(item.name)}
            >
              <Icon size={19} strokeWidth={2} />
              <span>{item.name}</span>
            </button>
          )
        })}
      </nav>

      <p className="sidebar-label">PREFERENCES</p>

      <nav className="sidebar-nav">
        <button
          className={`nav-item ${
            activePage === 'Notifications' ? 'active' : ''
          }`}
          onClick={() => onNavigate('Notifications')}
        >
          <Bell size={19} />
          <span>Notifications</span>
        </button>

        <button
          className={`nav-item ${
            activePage === 'Settings' ? 'active' : ''
          }`}
          onClick={() => onNavigate('Settings')}
        >
          <Settings size={19} />
          <span>Settings</span>
        </button>
      </nav>

      <div className="sidebar-bottom">
        <button
          className={`nav-item ${
            activePage === 'Help & Support' ? 'active' : ''
          }`}
          onClick={() => onNavigate('Help & Support')}
        >
          <HelpCircle size={19} />
          <span>Help & Support</span>
        </button>

        <button
          className="nav-item logout-button"
          onClick={() => onNavigate('Logout')}
        >
          <LogOut size={19} />
          <span>Log Out</span>
        </button>
      </div>

    </aside>
  )
}

export default Sidebar
