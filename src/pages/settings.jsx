
import { useEffect, useState } from 'react'
import {
  Store,
  UserRound,
  Bell,
  CreditCard,
  ShieldCheck,
  SlidersHorizontal,
  Save,
  Camera,
  Mail,
  Phone,
  MapPin,
  Clock,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
} from 'lucide-react'

const settingsSections = [
  { name: 'Pharmacy Information', icon: Store, description: 'Manage your pharmacy details' },
  { name: 'Account Settings', icon: UserRound, description: 'Manage your personal account' },
  { name: 'Notifications', icon: Bell, description: 'Control your notifications' },
  { name: 'Payment Settings', icon: CreditCard, description: 'Manage payment information' },
  { name: 'Security & Privacy', icon: ShieldCheck, description: 'Protect your account' },
  { name: 'Preferences', icon: SlidersHorizontal, description: 'Customise your experience' },
]

function Settings() {
  const [activeSection, setActiveSection] = useState('Pharmacy Information')
  const [saved, setSaved] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const [appearance, setAppearance] = useState(
    () => localStorage.getItem('pharmcare-appearance') || 'Light'
  )

  useEffect(() => {
    const theme = appearance.toLowerCase()

    document.documentElement.setAttribute('data-theme', theme)
    document.body.setAttribute('data-theme', theme)

    localStorage.setItem('pharmcare-appearance', appearance)
  }, [appearance])

  const [pharmacy, setPharmacy] = useState({
    name: 'PharmCare Pharmacy',
    email: 'pharmacy@example.com',
    phone: '+234 800 000 0000',
    address: '',
    registration: '',
    opening: '08:00',
    closing: '20:00',
  })

  const [account, setAccount] = useState({
    name: 'Pharmacist',
    email: 'admin@example.com',
    phone: '+234 800 000 0000',
  })

  const [notifications, setNotifications] = useState({
    orders: true,
    lowStock: true,
    priceUpdates: false,
    announcements: true,
    email: true,
    sms: false,
  })

  const [payment, setPayment] = useState({
    method: 'Bank Transfer',
    bank: '',
    accountName: '',
    accountNumber: '',
  })

  const [security, setSecurity] = useState({
    twoFactor: false,
    loginAlerts: true,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [preferences, setPreferences] = useState(() => ({
    currency: localStorage.getItem('pharmcare-currency') || 'NGN',
    language: localStorage.getItem('pharmcare-language') || 'English',
  }))

  const updateField = (setter, field, value) => {
    setter(previous => ({ ...previous, [field]: value }))
    setSaved(false)
  }

  const handleSave = event => {
    event.preventDefault()

    if (activeSection === 'Preferences') {
      localStorage.setItem('pharmcare-currency', preferences.currency)
      localStorage.setItem('pharmcare-language', preferences.language)
      localStorage.setItem('pharmcare-appearance', appearance)
      setSaved(true)
      return
    }

    if (activeSection === 'Security & Privacy') {
      if (security.newPassword || security.confirmPassword || security.currentPassword) {
        if (!security.currentPassword || !security.newPassword || !security.confirmPassword) {
          alert('Please complete all password fields.')
          return
        }

        if (security.newPassword !== security.confirmPassword) {
          alert('Your new passwords do not match.')
          return
        }

        alert('Password changes require the account security service to be connected.')
        return
      }
    }

    alert('Saving these details requires the PharmCare account service to be connected.')
  }

  const currentSection = settingsSections.find(
    section => section.name === activeSection
  )

  const Field = ({ label, value, onChange, placeholder, type = 'text', icon: Icon }) => (
    <label className="settings-field">
      <span>{label}</span>
      <div className="settings-input-wrap">
        {Icon && <Icon size={17} />}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder || label}
        />
      </div>
    </label>
  )

  const SelectField = ({ label, value, onChange, options }) => (
    <label className="settings-field">
      <span>{label}</span>
      <select value={value} onChange={onChange}>
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )

  const Toggle = ({ title, description, checked, onChange }) => (
    <div className="settings-toggle-row">
      <div>
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
      <button
        type="button"
        className={`settings-switch ${checked ? 'active' : ''}`}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
      >
        <span />
      </button>
    </div>
  )

  return (
    <div className="settings-page">
      <div className="settings-heading">
        <div>
          <span className="settings-eyebrow">PHARMACY MANAGEMENT</span>
          <h1>Settings</h1>
          <p>Manage your pharmacy, account and dashboard preferences.</p>
        </div>
      </div>

      <div className="settings-layout">
        <aside className="settings-menu">
          <h3>GENERAL SETTINGS</h3>

          {settingsSections.map(section => {
            const Icon = section.icon

            return (
              <button
                type="button"
                key={section.name}
                className={`settings-menu-item ${activeSection === section.name ? 'selected' : ''}`}
                onClick={() => {
                  setActiveSection(section.name)
                  setSaved(false)
                }}
              >
                <Icon size={19} />
                <span>
                  <strong>{section.name}</strong>
                  <small>{section.description}</small>
                </span>
              </button>
            )
          })}
        </aside>

        <form className="settings-content" onSubmit={handleSave}>
          <div className="settings-content-heading">
            <div className="settings-section-icon">
              {currentSection && <currentSection.icon size={22} />}
            </div>
            <div>
              <h2>{activeSection}</h2>
              <p>{currentSection?.description}</p>
            </div>
          </div>

          {activeSection === 'Pharmacy Information' && (
            <>
              <div className="settings-logo-upload">
                <div className="settings-logo-placeholder">
                  <Store size={27} />
                </div>
                <div>
                  <strong>Pharmacy profile</strong>
                  <p>Your pharmacy information displayed on PharmCare.</p>
                </div>
                <label className="settings-upload-button">
                  <Camera size={16} /> Change logo
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    hidden
                    onChange={e => {
                      const file = e.target.files?.[0]
                      if (!file) return

                      if (!file.type.startsWith('image/')) {
                        alert('Please select a valid image.')
                        return
                      }

                      if (file.size > 2 * 1024 * 1024) {
                        alert('Image must be smaller than 2MB.')
                        return
                      }

                      alert('Logo selected. Saving it requires the pharmacy account service.')
                    }}
                  />
                </label>
              </div>

              <div className="settings-form-grid">
                <Field label="Pharmacy Name" value={pharmacy.name} onChange={e => updateField(setPharmacy, 'name', e.target.value)} icon={Store} />
                <Field label="Pharmacy Email" value={pharmacy.email} onChange={e => updateField(setPharmacy, 'email', e.target.value)} type="email" icon={Mail} />
                <Field label="Phone Number" value={pharmacy.phone} onChange={e => updateField(setPharmacy, 'phone', e.target.value)} icon={Phone} />
                <Field label="Registration Number" value={pharmacy.registration} onChange={e => updateField(setPharmacy, 'registration', e.target.value)} placeholder="Enter registration number" />

                <div className="settings-field full">
                  <span>Pharmacy Address</span>
                  <div className="settings-input-wrap">
                    <MapPin size={17} />
                    <input
                      value={pharmacy.address}
                      onChange={e => updateField(setPharmacy, 'address', e.target.value)}
                      placeholder="Enter your pharmacy address"
                    />
                  </div>
                </div>

                <Field label="Opening Time" value={pharmacy.opening} onChange={e => updateField(setPharmacy, 'opening', e.target.value)} type="time" icon={Clock} />
                <Field label="Closing Time" value={pharmacy.closing} onChange={e => updateField(setPharmacy, 'closing', e.target.value)} type="time" icon={Clock} />
              </div>
            </>
          )}

          {activeSection === 'Account Settings' && (
            <div className="settings-form-grid">
              <Field label="Full Name" value={account.name} onChange={e => updateField(setAccount, 'name', e.target.value)} icon={UserRound} />
              <Field label="Email Address" value={account.email} onChange={e => updateField(setAccount, 'email', e.target.value)} type="email" icon={Mail} />
              <Field label="Phone Number" value={account.phone} onChange={e => updateField(setAccount, 'phone', e.target.value)} icon={Phone} />
            </div>
          )}

          {activeSection === 'Notifications' && (
            <div className="settings-options">
              <h3>Notification alerts</h3>
              <p className="settings-muted">Choose which updates you want to receive.</p>
              <Toggle title="New orders" description="Get notified when a new order is received." checked={notifications.orders} onChange={v => updateField(setNotifications, 'orders', v)} />
              <Toggle title="Low stock alerts" description="Know when medicines are running low." checked={notifications.lowStock} onChange={v => updateField(setNotifications, 'lowStock', v)} />
              <Toggle title="Price updates" description="Receive updates about medicine price changes." checked={notifications.priceUpdates} onChange={v => updateField(setNotifications, 'priceUpdates', v)} />
              <Toggle title="System announcements" description="Important PharmCare news and announcements." checked={notifications.announcements} onChange={v => updateField(setNotifications, 'announcements', v)} />
              <h3 className="settings-subheading">Notification channels</h3>
              <Toggle title="Email notifications" description="Receive notifications by email." checked={notifications.email} onChange={v => updateField(setNotifications, 'email', v)} />
              <Toggle title="SMS notifications" description="Receive important alerts by SMS." checked={notifications.sms} onChange={v => updateField(setNotifications, 'sms', v)} />
            </div>
          )}

          {activeSection === 'Payment Settings' && (
            <>
              <div className="settings-info-note">
                <CreditCard size={19} />
                <p>Manage the payment details your pharmacy uses. Payment details require secure account storage.</p>
              </div>
              <div className="settings-form-grid">
                <SelectField label="Preferred Payment Method" value={payment.method} onChange={e => updateField(setPayment, 'method', e.target.value)} options={[
                  { value: 'Bank Transfer', label: 'Bank Transfer' },
                  { value: 'Card', label: 'Card Payment' },
                  { value: 'Cash', label: 'Cash' },
                ]} />
                <Field label="Bank Name" value={payment.bank} onChange={e => updateField(setPayment, 'bank', e.target.value)} placeholder="Enter bank name" />
                <Field label="Account Name" value={payment.accountName} onChange={e => updateField(setPayment, 'accountName', e.target.value)} placeholder="Enter account name" />
                <Field label="Account Number" value={payment.accountNumber} onChange={e => updateField(setPayment, 'accountNumber', e.target.value)} placeholder="Enter account number" />
              </div>
            </>
          )}

          {activeSection === 'Security & Privacy' && (
            <div className="settings-options">
              <h3>Account protection</h3>
              <Toggle title="Two-factor authentication" description="Add an extra layer of protection to your account." checked={security.twoFactor} onChange={v => updateField(setSecurity, 'twoFactor', v)} />
              <Toggle title="Login alerts" description="Receive an alert when your account is accessed." checked={security.loginAlerts} onChange={v => updateField(setSecurity, 'loginAlerts', v)} />
              <h3 className="settings-subheading">Change password</h3>
              <div className="settings-form-grid">
                <Field label="Current Password" value={security.currentPassword} onChange={e => updateField(setSecurity, 'currentPassword', e.target.value)} type={showPassword ? 'text' : 'password'} icon={Lock} />
                <Field label="New Password" value={security.newPassword} onChange={e => updateField(setSecurity, 'newPassword', e.target.value)} type={showPassword ? 'text' : 'password'} icon={Lock} />
                <Field label="Confirm New Password" value={security.confirmPassword} onChange={e => updateField(setSecurity, 'confirmPassword', e.target.value)} type={showPassword ? 'text' : 'password'} icon={Lock} />
              </div>
              <button type="button" className="settings-show-password" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                {showPassword ? 'Hide passwords' : 'Show passwords'}
              </button>
            </div>
          )}

          {activeSection === 'Preferences' && (
            <div className="settings-form-grid">
              <SelectField
                label="Currency"
                value={preferences.currency}
                onChange={e => updateField(setPreferences, 'currency', e.target.value)}
                options={[
                  { value: 'NGN', label: '₦ Nigerian Naira (NGN)' },
                  { value: 'USD', label: '$ US Dollar (USD)' },
                ]}
              />

              <SelectField
                label="Language"
                value={preferences.language}
                onChange={e => updateField(setPreferences, 'language', e.target.value)}
                options={[
                  { value: 'English', label: 'English' },
                  { value: 'French', label: 'French' },
                  { value: 'Arabic', label: 'Arabic' },
                  { value: 'Yoruba', label: 'Yorùbá' },
                  { value: 'Hausa', label: 'Hausa' },
                  { value: 'Igbo', label: 'Igbo' },
                ]}
              />

              <SelectField
                label="Dashboard Appearance"
                value={appearance}
                onChange={e => {
                  setAppearance(e.target.value)
                  setSaved(false)
                }}
                options={[
                  { value: 'Light', label: 'Light Mode' },
                  { value: 'Dark', label: 'Dark Mode' },
                ]}
              />
            </div>
          )}

          <div className="settings-save-row">
            {saved && (
              <span className="settings-saved-message">
                <CheckCircle2 size={17} /> Preferences saved
              </span>
            )}

            <button type="submit" className="settings-save-button">
              <Save size={17} /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Settings
