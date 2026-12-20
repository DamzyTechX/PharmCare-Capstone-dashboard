import { useMemo, useState } from 'react'
import {
  ClipboardList, Search, Plus, X, Check, Clock3, PackageCheck,
  CircleAlert, ChevronDown, MessageCircle, Mail, Phone, BookOpen,
  LifeBuoy, Send, ChevronRight, FileText, Truck, RefreshCw
} from 'lucide-react'

const ORDER_KEY = 'pharmcare-orders'
const TICKET_KEY = 'pharmcare-support-tickets'

const readStorage = (key) => {
  try { return JSON.parse(localStorage.getItem(key) || '[]') } catch { return [] }
}
const saveStorage = (key, value) => localStorage.setItem(key, JSON.stringify(value))
const money = (value) => new Intl.NumberFormat('en-NG', {
  style: 'currency', currency: 'NGN', maximumFractionDigits: 2
}).format(Number(value || 0))

const statusOptions = ['Pending', 'Processing', 'Ready', 'Completed', 'Cancelled']
const statusClass = (status) => status.toLowerCase()

export function OrdersPage() {
  const [orders, setOrders] = useState(readStorage(ORDER_KEY))
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState({ customer: '', phone: '', medicine: '', quantity: '1', price: '', note: '' })

  const filtered = useMemo(() => orders.filter(order => {
    const matchesStatus = filter === 'All' || order.status === filter
    const search = `${order.id} ${order.customer} ${order.medicine} ${order.phone}`.toLowerCase()
    return matchesStatus && search.includes(query.toLowerCase())
  }), [orders, filter, query])

  const updateOrders = (next) => {
    setOrders(next)
    saveStorage(ORDER_KEY, next)
  }

  const createOrder = (event) => {
    event.preventDefault()
    if (!form.customer.trim() || !form.medicine.trim() || Number(form.quantity) < 1 || Number(form.price) < 0) return
    const order = {
      id: `PC-${Date.now().toString().slice(-7)}`,
      customer: form.customer.trim(), phone: form.phone.trim(),
      medicine: form.medicine.trim(), quantity: Number(form.quantity),
      price: Number(form.price), note: form.note.trim(),
      status: 'Pending', createdAt: new Date().toISOString()
    }
    updateOrders([order, ...orders])
    setForm({ customer: '', phone: '', medicine: '', quantity: '1', price: '', note: '' })
    setShowForm(false)
  }

  const changeStatus = (id, status) => {
    updateOrders(orders.map(order => order.id === id ? { ...order, status } : order))
    setSelected(current => current?.id === id ? { ...current, status } : current)
  }

  const removeOrder = (id) => {
    if (!window.confirm('Remove this order from the dashboard?')) return
    updateOrders(orders.filter(order => order.id !== id))
    setSelected(null)
  }

  const counts = statusOptions.reduce((acc, status) => {
    acc[status] = orders.filter(order => order.status === status).length
    return acc
  }, {})

  return (
    <div className="work-page">
      <div className="work-page-heading">
        <div><span className="work-eyebrow">PHARMACY OPERATIONS</span><h1>Orders</h1><p>Review customer orders and keep each request moving.</p></div>
        <button className="work-primary-button" onClick={() => setShowForm(v => !v)}><Plus size={17}/> Create order</button>
      </div>

      <div className="order-stat-grid">
        <div className="work-stat"><span>Total orders</span><strong>{orders.length}</strong><small>All recorded orders</small></div>
        <div className="work-stat"><span>Pending</span><strong>{counts.Pending || 0}</strong><small>Awaiting review</small></div>
        <div className="work-stat"><span>Processing</span><strong>{counts.Processing || 0}</strong><small>Being prepared</small></div>
        <div className="work-stat"><span>Completed</span><strong>{counts.Completed || 0}</strong><small>Successfully fulfilled</small></div>
      </div>

      {showForm && <form className="work-panel order-form" onSubmit={createOrder}>
        <div className="work-panel-heading"><div><h2>Create a new order</h2><p>Enter the customer and medicine details.</p></div><button type="button" className="work-icon-button" onClick={() => setShowForm(false)} aria-label="Close"><X size={18}/></button></div>
        <div className="work-form-grid">
          <label>Customer name<input required value={form.customer} onChange={e => setForm({...form, customer:e.target.value})} placeholder="Enter customer name"/></label>
          <label>Phone number<input value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="+234..."/></label>
          <label>Medicine<input required value={form.medicine} onChange={e => setForm({...form, medicine:e.target.value})} placeholder="Medicine name"/></label>
          <label>Quantity<input required type="number" min="1" value={form.quantity} onChange={e => setForm({...form, quantity:e.target.value})}/></label>
          <label>Unit price (₦)<input required type="number" min="0" step="0.01" value={form.price} onChange={e => setForm({...form, price:e.target.value})} placeholder="0.00"/></label>
          <label className="work-field-full">Order note (optional)<textarea rows="2" value={form.note} onChange={e => setForm({...form, note:e.target.value})} placeholder="Add any useful order notes"/></label>
        </div>
        <div className="work-form-actions"><button type="button" className="work-secondary-button" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className="work-primary-button"><Check size={16}/> Save order</button></div>
      </form>}

      <section className="work-panel">
        <div className="work-panel-heading order-list-heading"><div><h2>Order management</h2><p>Search orders and update their progress.</p></div><div className="work-search"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search customer, medicine or ID"/></div></div>
        <div className="order-filter-row">
          {['All', ...statusOptions].map(status => <button key={status} className={`order-filter ${filter === status ? 'selected' : ''}`} onClick={() => setFilter(status)}>{status}<span>{status === 'All' ? orders.length : counts[status] || 0}</span></button>)}
        </div>
        {filtered.length ? <div className="work-table-wrap"><table className="work-table"><thead><tr><th>Order</th><th>Customer</th><th>Medicine</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>
          {filtered.map(order => <tr key={order.id}>
            <td><strong>{order.id}</strong><small>{new Date(order.createdAt).toLocaleDateString()}</small></td>
            <td>{order.customer}<small>{order.phone || 'No phone provided'}</small></td>
            <td>{order.medicine}<small>Qty: {order.quantity}</small></td>
            <td>{money(order.price * order.quantity)}</td>
            <td><span className={`order-status ${statusClass(order.status)}`}>{order.status}</span></td>
            <td><button className="work-table-action" onClick={() => setSelected(order)}>View / update</button></td>
          </tr>)}
        </tbody></table></div> : <div className="work-empty"><div className="work-empty-icon"><ClipboardList size={25}/></div><h3>{query || filter !== 'All' ? 'No matching orders' : 'No orders yet'}</h3><p>{query || filter !== 'All' ? 'Try another search or status filter.' : 'Orders you create will appear here, ready for you to review and update.'}</p>{!orders.length && <button className="work-secondary-button" onClick={() => setShowForm(true)}><Plus size={16}/> Create your first order</button>}</div>}
      </section>

      {selected && <div className="work-modal-backdrop" onClick={() => setSelected(null)}><section className="work-modal" onClick={e => e.stopPropagation()}>
        <div className="work-panel-heading"><div><span className="work-eyebrow">ORDER DETAILS</span><h2>{selected.id}</h2></div><button className="work-icon-button" onClick={() => setSelected(null)}><X size={18}/></button></div>
        <div className="order-detail-grid"><div><small>Customer</small><strong>{selected.customer}</strong></div><div><small>Phone</small><strong>{selected.phone || 'Not provided'}</strong></div><div><small>Medicine</small><strong>{selected.medicine}</strong></div><div><small>Quantity</small><strong>{selected.quantity}</strong></div><div><small>Total amount</small><strong>{money(selected.price * selected.quantity)}</strong></div><div><small>Date created</small><strong>{new Date(selected.createdAt).toLocaleString()}</strong></div></div>
        {selected.note && <p className="order-note"><strong>Note:</strong> {selected.note}</p>}
        <label className="work-status-select">Update order status<select value={selected.status} onChange={e => changeStatus(selected.id, e.target.value)}>{statusOptions.map(s => <option key={s}>{s}</option>)}</select></label>
        <div className="work-form-actions"><button className="work-danger-button" onClick={() => removeOrder(selected.id)}>Remove order</button><button className="work-primary-button" onClick={() => setSelected(null)}>Done</button></div>
      </section></div>}
      <p className="work-local-note">Order records are currently saved in this browser only. Shared pharmacy order processing will require the backend connection.</p>
    </div>
  )
}

const faqs = [
  { category:'Inventory', question:'How do I add a medicine to my inventory?', answer:'Open Medicine Inventory or Add Medicine from the sidebar. Enter the medicine name, strength, category, quantity, price and any other available details, then save.' },
  { category:'Inventory', question:'How can I change a medicine price or stock quantity?', answer:'Open Medicine Inventory to edit a medicine, or use Price Management to update its selling price. Save your changes to update the dashboard.' },
  { category:'Orders', question:'How do I manage a customer order?', answer:'Open Orders, select an order to view its details, then use the status selector to move it through Pending, Processing, Ready, Completed or Cancelled.' },
  { category:'Account', question:'Can I change my pharmacy information?', answer:'Open Settings and choose Pharmacy Information. You can edit the fields on screen. Persisting account details across devices requires the account backend.' },
  { category:'Account', question:'Why are my changes not showing on another device?', answer:'This version stores inventory, order and support information in the current browser. A connected backend is needed to synchronise information across devices and staff accounts.' },
  { category:'Technical', question:'The dashboard is not loading correctly. What should I do?', answer:'Refresh the page first. If the issue continues, try a hard refresh with Ctrl + Shift + R, then send a support request with the page name and a short description of what happened.' },
]

export function HelpSupportPage() {
  const [search, setSearch] = useState('')
  const [openFaq, setOpenFaq] = useState(0)
  const [category, setCategory] = useState('All')
  const [ticket, setTicket] = useState({ name:'', email:'', topic:'General question', message:'' })
  const [sent, setSent] = useState(false)
  const [tickets, setTickets] = useState(readStorage(TICKET_KEY))

  const visibleFaqs = faqs.filter(f => (category === 'All' || f.category === category) && `${f.question} ${f.answer}`.toLowerCase().includes(search.toLowerCase()))
  const submitTicket = (event) => {
    event.preventDefault()
    const next = [{ id:`SUP-${Date.now().toString().slice(-6)}`, ...ticket, createdAt:new Date().toISOString(), status:'Saved locally' }, ...tickets]
    setTickets(next)
    saveStorage(TICKET_KEY, next)
    setTicket({ name:'', email:'', topic:'General question', message:'' })
    setSent(true)
  }

  return <div className="work-page">
    <div className="work-page-heading"><div><span className="work-eyebrow">WE'RE HERE TO HELP</span><h1>Help &amp; Support</h1><p>Find answers, learn how to use your dashboard, or send us a support request.</p></div></div>
    <div className="support-hero"><div className="support-hero-icon"><LifeBuoy size={26}/></div><div><h2>How can we help?</h2><p>Search the help articles or browse common questions below.</p></div><div className="support-search"><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search help topics..."/></div></div>
    <div className="support-layout">
      <section className="work-panel support-faq-panel"><div className="work-panel-heading"><div><h2>Frequently asked questions</h2><p>Quick answers to common dashboard questions.</p></div><BookOpen size={20}/></div>
        <div className="support-categories">{['All','Inventory','Orders','Account','Technical'].map(c => <button key={c} className={category===c?'selected':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <div className="support-faq-list">{visibleFaqs.map((faq,i)=><article className={`support-faq ${openFaq===i?'open':''}`} key={faq.question}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)}><span>{faq.question}</span><ChevronDown size={18}/></button>{openFaq===i&&<p>{faq.answer}</p>}</article>)}
        {!visibleFaqs.length&&<div className="work-empty compact"><h3>No articles found</h3><p>Try a different search term or category.</p></div>}</div>
      </section>
      <aside className="support-side">
        <section className="work-panel support-contact-card"><div className="support-card-icon"><MessageCircle size={20}/></div><h3>Contact support</h3><p>Send a message about a dashboard issue or a question. Your request will be saved in this browser until the support service is connected.</p><div className="support-contact-line"><Mail size={16}/> Direct email support will be enabled when the support contact is configured.</div><div className="support-contact-line"><Clock3 size={15}/> Support hours: Monday–Friday</div></section>
        <section className="work-panel support-contact-card"><div className="support-card-icon"><FileText size={20}/></div><h3>Helpful reminders</h3><ul><li>Keep medicine prices and stock quantities up to date.</li><li>Review pending orders regularly.</li><li>Do not store patient medical details in support notes.</li></ul></section>
      </aside>
    </div>
    <section className="work-panel support-form-panel"><div className="work-panel-heading"><div><h2>Send a support request</h2><p>Describe what you need help with. Please do not include sensitive patient information.</p></div><Send size={20}/></div>
      {sent&&<div className="support-success"><Check size={17}/> Your request has been saved in this browser. It has not been sent to a support team yet.</div>}
      <form onSubmit={submitTicket}><div className="work-form-grid"><label>Your name<input required value={ticket.name} onChange={e=>setTicket({...ticket,name:e.target.value})} placeholder="Full name"/></label><label>Email address<input required type="email" value={ticket.email} onChange={e=>setTicket({...ticket,email:e.target.value})} placeholder="you@example.com"/></label><label>Topic<select value={ticket.topic} onChange={e=>setTicket({...ticket,topic:e.target.value})}><option>General question</option><option>Medicine inventory</option><option>Orders</option><option>Settings and account</option><option>Technical issue</option></select></label><label className="work-field-full">How can we help?<textarea required rows="4" value={ticket.message} onChange={e=>setTicket({...ticket,message:e.target.value})} placeholder="Explain the issue and what you were trying to do..."/></label></div><div className="work-form-actions"><button className="work-primary-button" type="submit"><Send size={16}/> Save support request</button></div></form>
      {tickets.length>0&&<div className="support-ticket-list"><strong>Requests saved on this device ({tickets.length})</strong>{tickets.slice(0,3).map(t=><div key={t.id}><span>{t.id} · {t.topic}</span><small>{new Date(t.createdAt).toLocaleString()} · {t.status}</small></div>)}</div>}
    </section>
    <p className="work-local-note">This support form currently stores requests locally; it does not email or submit them to a live support team.</p>
  </div>
}
