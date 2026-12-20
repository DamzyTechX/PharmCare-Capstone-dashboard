import { useEffect, useMemo, useState } from 'react'
import {
  Package, Plus, Search, Pencil, Trash2, Tags, X, Save, ArrowLeft,
  Pill, AlertTriangle, CalendarDays, Boxes, CheckCircle2, SlidersHorizontal
} from 'lucide-react'

const emptyForm = {
  name: '', genericName: '', category: '', brand: '', strength: '',
  dosageForm: '', sku: '', price: '', quantity: '', lowStockAt: '10',
  expiryDate: '', description: '',
}

const formatMoney = (amount, currency) => new Intl.NumberFormat('en-NG', {
  style: 'currency', currency, maximumFractionDigits: 2,
}).format(Number(amount || 0))

function Field({ label, children, required = false, hint }) {
  return (
    <label className="med-field">
      <span>{label}{required && <b> *</b>}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  )
}

function MedicinePages({
  page, medicines, currency, editingMedicine, onSave, onEdit,
  onRemove, onUpdatePrice, onUpdateStock, onNavigate,
}) {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [form, setForm] = useState(emptyForm)
  const [priceTarget, setPriceTarget] = useState(null)
  const [newPrice, setNewPrice] = useState('')
  const [stockTarget, setStockTarget] = useState(null)
  const [newStock, setNewStock] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (page === 'Add Medicine') {
      setForm(editingMedicine ? { ...emptyForm, ...editingMedicine } : emptyForm)
      setNotice('')
    }
  }, [page, editingMedicine])

  const categories = useMemo(() => ['All', ...new Set(medicines.map(m => m.category).filter(Boolean))], [medicines])
  const filtered = medicines.filter(m => {
    const q = search.trim().toLowerCase()
    const matchesSearch = !q || [m.name, m.genericName, m.brand, m.sku, m.category].some(v => String(v || '').toLowerCase().includes(q))
    const matchesCategory = categoryFilter === 'All' || m.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const updateField = (key, value) => setForm(current => ({ ...current, [key]: value }))

  const submitMedicine = (event) => {
    event.preventDefault()
    const medicine = {
      ...form,
      id: editingMedicine?.id || `med-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      price: Number(form.price),
      quantity: Number(form.quantity),
      lowStockAt: Number(form.lowStockAt || 10),
      createdAt: editingMedicine?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    onSave(medicine)
  }

  const deleteMedicine = (medicine) => {
    const confirmed = window.confirm(`Remove ${medicine.name} from your medicine inventory? This cannot be undone.`)
    if (confirmed) onRemove(medicine.id)
  }

  const openPrice = (medicine) => {
    setPriceTarget(medicine)
    setNewPrice(String(medicine.price))
  }

  const savePrice = (event) => {
    event.preventDefault()
    if (newPrice === '' || !Number.isFinite(Number(newPrice)) || Number(newPrice) < 0) return
    onUpdatePrice(priceTarget.id, newPrice)
    setPriceTarget(null)
  }

  const saveStock = (event) => {
    event.preventDefault()
    if (newStock === '' || !Number.isInteger(Number(newStock)) || Number(newStock) < 0) return
    onUpdateStock(stockTarget.id, newStock)
    setStockTarget(null)
  }

  if (page === 'Add Medicine') {
    return (
      <div className="med-page">
        <div className="med-page-heading">
          <div>
            <p className="eyebrow">MEDICINE CATALOGUE</p>
            <h1>{editingMedicine ? 'Edit medicine' : 'Add medicine'}</h1>
            <p>{editingMedicine ? 'Update the medicine information below.' : 'Enter the details of a medicine to add it to your inventory.'}</p>
          </div>
          <button className="med-outline-button" onClick={() => onNavigate('Medicine Inventory')}><ArrowLeft size={17} /> Back to inventory</button>
        </div>

        <form className="med-form-panel" onSubmit={submitMedicine}>
          <div className="med-form-section-heading">
            <div className="med-section-icon"><Pill size={20} /></div>
            <div><h2>Medicine information</h2><p>Fields marked with * are required.</p></div>
          </div>
          <div className="med-form-grid">
            <Field label="Medicine name" required>
              <input value={form.name} onChange={e => updateField('name', e.target.value)} placeholder="e.g. Paracetamol" required />
            </Field>
            <Field label="Generic name">
              <input value={form.genericName} onChange={e => updateField('genericName', e.target.value)} placeholder="e.g. Acetaminophen" />
            </Field>
            <Field label="Category" required>
              <select value={form.category} onChange={e => updateField('category', e.target.value)} required>
                <option value="">Select category</option>
                {['Analgesics', 'Antibiotics', 'Antimalarials', 'Antihistamines', 'Vitamins & Supplements', 'Cough & Cold', 'Digestive Health', 'First Aid', 'Other'].map(v => <option key={v}>{v}</option>)}
              </select>
            </Field>
            <Field label="Brand">
              <input value={form.brand} onChange={e => updateField('brand', e.target.value)} placeholder="Brand or manufacturer" />
            </Field>
            <Field label="Strength / dosage">
              <input value={form.strength} onChange={e => updateField('strength', e.target.value)} placeholder="e.g. 500mg" />
            </Field>
            <Field label="Dosage form">
              <select value={form.dosageForm} onChange={e => updateField('dosageForm', e.target.value)}>
                <option value="">Select form</option>
                {['Tablet', 'Capsule', 'Syrup', 'Suspension', 'Injection', 'Cream', 'Ointment', 'Drops', 'Inhaler', 'Other'].map(v => <option key={v}>{v}</option>)}
              </select>
            </Field>
            <Field label="Product / SKU code">
              <input value={form.sku} onChange={e => updateField('sku', e.target.value)} placeholder="Optional stock code" />
            </Field>
          </div>

          <div className="med-form-section-heading med-form-section-divider">
            <div className="med-section-icon"><Boxes size={20} /></div>
            <div><h2>Stock and pricing</h2><p>Set the selling price and current stock quantity.</p></div>
          </div>
          <div className="med-form-grid">
            <Field label={`Selling price (${currency})`} required>
              <input type="number" min="0" step="0.01" value={form.price} onChange={e => updateField('price', e.target.value)} placeholder="0.00" required />
            </Field>
            <Field label="Quantity in stock" required>
              <input type="number" min="0" step="1" value={form.quantity} onChange={e => updateField('quantity', e.target.value)} placeholder="Enter available units" required />
            </Field>
            <Field label="Low-stock alert at" hint="You'll see a low-stock warning at or below this quantity.">
              <input type="number" min="0" step="1" value={form.lowStockAt} onChange={e => updateField('lowStockAt', e.target.value)} />
            </Field>
            <Field label="Expiry date">
              <input type="date" value={form.expiryDate} onChange={e => updateField('expiryDate', e.target.value)} />
            </Field>
          </div>
          <Field label="Description / notes">
            <textarea rows="3" value={form.description} onChange={e => updateField('description', e.target.value)} placeholder="Optional medicine details or internal notes" />
          </Field>
          <div className="med-form-footer">
            <button type="button" className="med-outline-button" onClick={() => onNavigate('Medicine Inventory')}>Cancel</button>
            <button type="submit" className="primary-button"><Save size={17} /> {editingMedicine ? 'Save changes' : 'Add medicine'}</button>
          </div>
        </form>
      </div>
    )
  }

  const isPricePage = page === 'Price Management'
  const lowCount = medicines.filter(m => Number(m.quantity) <= Number(m.lowStockAt || 10)).length

  return (
    <div className="med-page">
      <div className="med-page-heading">
        <div>
          <p className="eyebrow">{isPricePage ? 'PRICING' : 'PHARMACY CATALOGUE'}</p>
          <h1>{isPricePage ? 'Price management' : 'Medicine inventory'}</h1>
          <p>{isPricePage ? 'Review medicine selling prices and update them when needed.' : 'View, search and manage all medicines in your pharmacy.'}</p>
        </div>
        {!isPricePage && <button className="primary-button" onClick={() => onEdit(null)}><Plus size={18} /> Add Medicine</button>}
      </div>

      <div className="med-overview-strip">
        <div><span className="med-overview-icon"><Package size={19} /></span><span><small>Total medicines</small><strong>{medicines.length}</strong></span></div>
        <div><span className="med-overview-icon"><Boxes size={19} /></span><span><small>Total units in stock</small><strong>{medicines.reduce((sum, m) => sum + Number(m.quantity || 0), 0).toLocaleString()}</strong></span></div>
        <div><span className="med-overview-icon warning"><AlertTriangle size={19} /></span><span><small>Low-stock items</small><strong>{lowCount}</strong></span></div>
      </div>

      <section className="med-table-panel">
        <div className="med-toolbar">
          <div className="med-search"><Search size={18} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search medicine, brand or SKU..." /></div>
          {!isPricePage && <div className="med-filter"><SlidersHorizontal size={16} /><select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>{categories.map(c => <option key={c}>{c}</option>)}</select></div>}
          <span className="med-result-count">{filtered.length} {filtered.length === 1 ? 'item' : 'items'}</span>
        </div>

        {filtered.length ? (
          <div className="med-table-scroll">
            <table className="med-table">
              <thead><tr>
                <th>MEDICINE</th><th>CATEGORY</th>{!isPricePage && <th>STOCK</th>}<th>SELLING PRICE</th>{!isPricePage && <th>EXPIRY DATE</th>}<th className="med-actions-heading">ACTIONS</th>
              </tr></thead>
              <tbody>
                {filtered.map(m => {
                  const isLow = Number(m.quantity) <= Number(m.lowStockAt || 10)
                  return <tr key={m.id}>
                    <td><div className="med-name-cell"><span className="medicine-avatar"><Pill size={18} /></span><span><strong>{m.name}</strong><small>{[m.strength, m.brand].filter(Boolean).join(' · ') || m.genericName || 'Medicine'}</small></span></div></td>
                    <td><span className="med-category">{m.category || 'Uncategorised'}</span></td>
                    {!isPricePage && <td><span className={`med-stock-pill ${isLow ? 'low' : 'good'}`}>{m.quantity} units{isLow ? ' · Low' : ''}</span></td>}
                    <td><strong className="med-price">{formatMoney(m.price, currency)}</strong></td>
                    {!isPricePage && <td>{m.expiryDate ? new Date(`${m.expiryDate}T00:00:00`).toLocaleDateString() : <span className="med-muted">Not set</span>}</td>}
                    <td><div className="med-row-actions">
                      <button title="Update price" aria-label={`Update price for ${m.name}`} onClick={() => openPrice(m)}><Tags size={16} /></button>
                      {!isPricePage && <button title="Update stock" aria-label={`Update stock for ${m.name}`} onClick={() => { setStockTarget(m); setNewStock(String(m.quantity)) }}><Boxes size={16} /></button>}
                      {!isPricePage && <button title="Edit medicine" aria-label={`Edit ${m.name}`} onClick={() => onEdit(m)}><Pencil size={16} /></button>}
                      {!isPricePage && <button className="danger" title="Remove medicine" aria-label={`Remove ${m.name}`} onClick={() => deleteMedicine(m)}><Trash2 size={16} /></button>}
                    </div></td>
                  </tr>
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="med-empty-state">
            <div className="med-empty-icon"><Package size={28} /></div>
            <h3>{medicines.length ? 'No matching medicines' : 'No medicines added yet'}</h3>
            <p>{medicines.length ? 'Try another search term or category.' : 'Add medicines to your catalogue. They will appear here with their stock and selling prices.'}</p>
            {!medicines.length && <button className="primary-button" onClick={() => onNavigate('Add Medicine')}><Plus size={17} /> Add your first medicine</button>}
          </div>
        )}
      </section>

      {priceTarget && (
        <div className="med-modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && setPriceTarget(null)}>
          <form className="med-modal" onSubmit={savePrice}>
            <button type="button" className="med-modal-close" onClick={() => setPriceTarget(null)} aria-label="Close"><X size={19} /></button>
            <div className="med-modal-icon"><Tags size={21} /></div>
            <h2>Update selling price</h2>
            <p>Change the current price for <strong>{priceTarget.name}</strong>.</p>
            <Field label={`New selling price (${currency})`} required>
              <input autoFocus type="number" min="0" step="0.01" value={newPrice} onChange={e => setNewPrice(e.target.value)} required />
            </Field>
            <div className="med-modal-footer">
              <button type="button" className="med-outline-button" onClick={() => setPriceTarget(null)}>Cancel</button>
              <button type="submit" className="primary-button"><Save size={16} /> Save price</button>
            </div>
          </form>
        </div>
      )}

      {stockTarget && (
        <div className="med-modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && setStockTarget(null)}>
          <form className="med-modal" onSubmit={saveStock}>
            <button type="button" className="med-modal-close" onClick={() => setStockTarget(null)} aria-label="Close"><X size={19} /></button>
            <div className="med-modal-icon"><Boxes size={21} /></div>
            <h2>Update stock quantity</h2>
            <p>Set the available units for <strong>{stockTarget.name}</strong>.</p>
            <Field label="Available quantity" required>
              <input autoFocus type="number" min="0" step="1" value={newStock} onChange={e => setNewStock(e.target.value)} required />
            </Field>
            <div className="med-modal-footer">
              <button type="button" className="med-outline-button" onClick={() => setStockTarget(null)}>Cancel</button>
              <button type="submit" className="primary-button"><Save size={16} /> Save stock</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default MedicinePages
