import {
  LayoutDashboard, Package, Plus, Tags, ClipboardList, LifeBuoy,
  Bell, Settings, LogOut, ChevronDown
} from 'lucide-react'

const menuItems = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Medicine Inventory', icon: Package },
  { name: 'Add Medicine', icon: Plus },
  { name: 'Price Management', icon: Tags },
  { name: 'Orders', icon: ClipboardList },
  { name: 'Help & Support', icon: LifeBuoy },
]

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img className="sidebar-logo-mark" src={`${import.meta.env.BASE_URL}pharmcare-icon.webp`} alt="PharmCare logo" />
        <span className="sidebar-wordmark">pharm<span>care</span><small>THE LOCAL APOTHECARY</small></span>
      </div>

      <div className="pharmacy-profile">
        <div className="profile-avatar"><img src={`${import.meta.env.BASE_URL}pharmcare-icon.webp`} alt="" /></div>
        <div className="profile-details"><strong>My Pharmacy</strong><span>Pharmacy Account</span></div>
        <ChevronDown className="profile-chevron" size={17} />
      </div>

      <p className="sidebar-label">MAIN MENU</p>
      <nav className="sidebar-nav">
        {menuItems.map(({ name, icon: Icon }) => (
          <button key={name} className={`nav-item ${activePage === name ? 'active' : ''}`} onClick={() => onNavigate(name)}>
            <Icon size={19} strokeWidth={2} /><span>{name}</span>
          </button>
        ))}
      </nav>

      <p className="sidebar-label">PREFERENCES</p>
      <nav className="sidebar-nav">
        <button className={`nav-item ${activePage === 'Notifications' ? 'active' : ''}`} onClick={() => onNavigate('Notifications')}><Bell size={19}/><span>Notifications</span></button>
        <button className={`nav-item ${activePage === 'Settings' ? 'active' : ''}`} onClick={() => onNavigate('Settings')}><Settings size={19}/><span>Settings</span></button>
      </nav>

      <div className="sidebar-bottom">
        <button className="nav-item logout-button" onClick={() => onNavigate('Logout')}><LogOut size={19}/><span>Log Out</span></button>
      </div>
    </aside>
  )
}
export default Sidebar
