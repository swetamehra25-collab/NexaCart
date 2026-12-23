import { useMemo, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ArrowDownLeft, ArrowRight, BadgeCheck, Bell, ChevronRight, CircleHelp, Clock3, Heart, MapPin, PackageCheck, Pencil, Plus, ShieldCheck, ShoppingBag, Truck, UserRound, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import { useWishlist } from '../hooks/useWishlist'

const sampleOrders = [
  { id: 'NX-842719', date: '18 Dec 2026', name: 'Nova X Pro 5G Smartphone', image: products[0].image, quantity: 1, total: 849, payment: 'Paid', status: 'Shipped', stage: 2, eta: 'Expected 24 Dec 2026', kind: 'online' },
  { id: 'NX-839264', date: '09 Dec 2026', name: 'Studio Pro Wireless Headphones', image: products[2].image, quantity: 1, total: 279, payment: 'Paid', status: 'Delivered', stage: 4, eta: 'Delivered 13 Dec 2026', kind: 'past' },
  { id: 'NX-836508', date: '02 Dec 2026', name: 'Everyday Leather Tote', image: products[4].image, quantity: 2, total: 198, payment: 'Paid', status: 'Delivered', stage: 4, eta: 'Delivered 07 Dec 2026', kind: 'past' },
  { id: 'NX-844031', date: '22 Dec 2026', name: 'Pulse Active Smartwatch', image: products[3].image, quantity: 1, total: 219, payment: 'Pending', status: 'Processing', stage: 1, eta: 'Payment confirmation required', kind: 'pending' },
  { id: 'NX-844198', date: '23 Dec 2026', name: 'AirFlex Noise Cancelling Earbuds', image: products[21].image, quantity: 1, total: 139, payment: 'Failed', status: 'Payment failed', stage: 0, eta: 'Payment was not completed', kind: 'pending' },
  { id: 'NX-828305', date: '19 Nov 2026', name: 'Glow Ritual Skincare Set', image: products[6].image, quantity: 1, total: 64, payment: 'Paid', status: 'Delivered', stage: 4, eta: 'Delivered 23 Nov 2026', kind: 'past' },
]
const stages = ['Order placed', 'Confirmed', 'Shipped', 'Out for delivery', 'Delivered']
const navItems = [
  { label: 'My Profile', to: '/account', icon: UserRound, end: true },
  { label: 'My Orders', to: '/account/orders', icon: ShoppingBag },
  { label: 'Delivery Addresses', to: '/account/addresses', icon: MapPin },
  { label: 'My Wishlist', to: '/account/wishlist', icon: Heart },
  { label: 'Help & Support', to: '/account/help', icon: CircleHelp },
]
const initialAddresses = [
  { id: 'addr-home', name: 'Alex Morgan', phone: '+1 (415) 555-0182', line: '845 Valencia Street, Apt 12', city: 'San Francisco', region: 'CA', zip: '94110', type: 'Home', isDefault: true },
  { id: 'addr-work', name: 'Alex Morgan', phone: '+1 (415) 555-0182', line: '275 Battery Street, Suite 400', city: 'San Francisco', region: 'CA', zip: '94111', type: 'Work', isDefault: false },
]
function readAddresses() { try { return JSON.parse(localStorage.getItem('nexacart-addresses') || 'null') || initialAddresses } catch { return initialAddresses } }
function readProfile() { try { return JSON.parse(localStorage.getItem('nexacart-profile') || 'null') || { name: 'Alex Morgan', email: 'alex.morgan@example.com', phone: '+1 (415) 555-0182' } } catch { return { name: 'Alex Morgan', email: 'alex.morgan@example.com', phone: '+1 (415) 555-0182' } } }

function AccountShell({ title, subtitle, children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileNav, setMobileNav] = useState(false)
  const logout = () => { navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return <main className="account-page">
    <div className="account-crumb"><Link to="/">Home</Link><ChevronRight size={14}/><span>My account</span>{location.pathname !== '/account' && <><ChevronRight size={14}/><span>{title}</span></>}</div>
    <div className="account-welcome"><div><span className="account-eyebrow">YOUR NEXACART SPACE</span><h1>{title}</h1><p>{subtitle}</p></div><div className="account-avatar">AM</div></div>
    <button className="account-nav-toggle" onClick={() => setMobileNav(!mobileNav)}><UserRound size={17}/> Account menu <ChevronRight className={mobileNav ? 'rotate-icon' : ''} size={16}/></button>
    <div className="account-layout"><aside className={`account-sidebar ${mobileNav ? 'account-sidebar-open' : ''}`}><div className="account-user"><div className="account-avatar small-avatar">AM</div><div><b>Alex Morgan</b><span>alex.morgan@example.com</span></div></div><nav aria-label="Account navigation">{navItems.map(({ label, to, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={() => setMobileNav(false)}><Icon size={17}/>{label}<ChevronRight size={15}/></NavLink>)}<button className="account-logout" onClick={logout}><ArrowDownLeft size={17}/> Logout <small>(demo)</small></button></nav><div className="account-sidebar-help"><ShieldCheck size={18}/><span><b>Your privacy matters</b><small>Your profile stays on this device.</small></span></div></aside><section className="account-content"><div className="account-content-heading"><div><h2>{title}</h2><p>{subtitle}</p></div><span className="demo-chip"><BadgeCheck size={13}/> Demo account</span></div>{children}</section></div>
  </main>
}

function ProfilePage({ notify }) {
  const [profile, setProfile] = useState(readProfile)
  const [editing, setEditing] = useState(false)
  const { items: savedItems } = useWishlist()
  const update = (event) => { event.preventDefault(); const data = Object.fromEntries(new FormData(event.currentTarget)); setProfile(data); localStorage.setItem('nexacart-profile', JSON.stringify(data)); setEditing(false); notify('Profile details saved on this device') }
  return <AccountShell title="My Profile" subtitle="Your details, preferences and account information in one place.">
    <div className="profile-highlight"><div className="profile-highlight-icon"><UserRound size={21}/></div><div><b>Welcome back, {profile.name.split(' ')[0]}</b><span>Your NexaCart profile is ready when you are.</span></div><button onClick={() => setEditing(!editing)}><Pencil size={14}/>{editing ? 'Cancel' : 'Edit profile'}</button></div>
    <div className="account-stats"><div><span>ORDERS PLACED</span><b>{sampleOrders.length.toString().padStart(2, '0')}</b><small>Since joining</small></div><div><span>ITEMS SAVED</span><b>{savedItems.length.toString().padStart(2, '0')}</b><small>In your wishlist</small></div><div><span>MEMBER SINCE</span><b>2024</b><small>Thanks for being here</small></div></div>
    {editing ? <form className="account-form profile-form" onSubmit={update}><label>Full name<input name="name" defaultValue={profile.name} required/></label><label>Email address<input name="email" type="email" defaultValue={profile.email} required/></label><label>Phone number<input name="phone" defaultValue={profile.phone} required/></label><button className="account-primary-button" type="submit">Save changes <ArrowRight size={15}/></button></form> : <div className="account-info-card"><div className="account-card-title"><div><span className="account-eyebrow">PERSONAL INFORMATION</span><h3>Profile details</h3></div><span className="private-pill"><ShieldCheck size={13}/> Private</span></div><dl className="profile-details"><div><dt>Full name</dt><dd>{profile.name}</dd></div><div><dt>Email address</dt><dd>{profile.email}</dd></div><div><dt>Phone number</dt><dd>{profile.phone}</dd></div></dl></div>}
    <div className="account-shortcuts"><Link to="/account/orders"><span className="shortcut-icon"><PackageCheck size={19}/></span><span><b>Track an order</b><small>See your latest delivery progress</small></span><ChevronRight size={17}/></Link><Link to="/account/addresses"><span className="shortcut-icon"><MapPin size={19}/></span><span><b>Manage addresses</b><small>Keep delivery details up to date</small></span><ChevronRight size={17}/></Link><Link to="/account/help"><span className="shortcut-icon"><CircleHelp size={19}/></span><span><b>Need a hand?</b><small>Find help with your NexaCart order</small></span><ChevronRight size={17}/></Link></div>
  </AccountShell>
}

function OrdersPage() {
  const [tab, setTab] = useState('Online Orders')
  const [opened, setOpened] = useState('')
  const [tracking, setTracking] = useState('')
  const tabs = ['Online Orders', 'Recent Orders', 'Past Orders', 'Pending / Failed Orders']
  const filtered = useMemo(() => {
    if (tab === 'Online Orders') return sampleOrders.filter((order) => order.kind === 'online' || order.kind === 'pending')
    if (tab === 'Recent Orders') return sampleOrders.filter((order) => order.kind !== 'past')
    if (tab === 'Past Orders') return sampleOrders.filter((order) => order.kind === 'past')
    return sampleOrders.filter((order) => order.kind === 'pending')
  }, [tab])
  const tabCount = (name) => {
    if (name === 'Online Orders') return sampleOrders.filter((order) => order.kind === 'online' || order.kind === 'pending').length
    if (name === 'Recent Orders') return sampleOrders.filter((order) => order.kind !== 'past').length
    if (name === 'Past Orders') return sampleOrders.filter((order) => order.kind === 'past').length
    return sampleOrders.filter((order) => order.kind === 'pending').length
  }
  return <AccountShell title="My Orders" subtitle="Your demo order history and delivery updates.">
    <div className="demo-notice"><Bell size={16}/><span><b>Sample order data</b> — these orders are demonstrations only. No courier or live tracking service is connected.</span></div>
    <div className="orders-tabs" role="tablist">{tabs.map((name) => <button key={name} role="tab" aria-selected={tab === name} className={tab === name ? 'active' : ''} onClick={() => { setTab(name); setTracking(''); setOpened('') }}>{name}<span>{tabCount(name)}</span></button>)}</div>
    {filtered.length ? <div className="orders-list">{filtered.map((order) => <article className="order-card" key={order.id}><div className="order-card-top"><div><span>ORDER PLACED <b>{order.date}</b></span><span>ORDER ID <b>{order.id}</b></span></div><span className={`order-status status-${order.status.toLowerCase().replaceAll(' ', '-')}`}><i/>{order.status}</span></div><div className="order-product"><img src={order.image} alt={order.name}/><div className="order-product-name"><small>DEMO ORDER · {order.id}</small><h3>{order.name}</h3><span>Qty {order.quantity} · ${order.total.toFixed(2)}</span></div><div className="order-payment"><small>PAYMENT</small><b className={order.payment === 'Paid' ? 'paid-text' : order.payment === 'Failed' ? 'failed-text' : 'pending-text'}>{order.payment}</b></div></div><div className="order-card-bottom"><div><small>ORDER TOTAL</small><b>${order.total.toFixed(2)}</b></div><div className="order-actions"><button className="order-secondary" onClick={() => setOpened(opened === order.id ? '' : order.id)}>{opened === order.id ? 'Hide details' : 'View details'} <ChevronRight size={14}/></button><button className="account-primary-button compact-button" onClick={() => setTracking(tracking === order.id ? '' : order.id)}><Truck size={15}/>{tracking === order.id ? 'Hide tracking' : 'Track order'}</button></div></div>{opened === order.id && <div className="order-expanded"><div><span>Delivery estimate</span><b>{order.eta}</b></div><div><span>Payment method</span><b>Visa ending in 4242 · {order.payment}</b></div><div><span>Delivery address</span><b>Alex Morgan · San Francisco, CA 94110</b></div><p>Order details shown here are sample data for demonstration only.</p></div>}{tracking === order.id && <div className="tracking-panel"><div className="tracking-title"><div><span className="account-eyebrow">DELIVERY UPDATE · DEMO</span><h4>{order.id}</h4></div><span>{order.eta}</span></div><div className="tracking-timeline">{stages.map((stage, index) => <div key={stage} className={`tracking-stage ${index <= order.stage ? 'stage-complete' : ''} ${index === order.stage ? 'stage-current' : ''}`}><span className="stage-dot">{index < order.stage ? <BadgeCheck size={12}/> : index === order.stage ? <Truck size={12}/> : <span/>}</span><div><b>{stage}</b><small>{index <= order.stage ? (index === order.stage ? 'Current demo status' : 'Complete') : 'Coming up'}</small></div></div>)}</div><small className="tracking-disclaimer">Illustrative timeline only — live carrier tracking is not connected.</small></div>}</article>)}</div> : <div className="account-empty"><Clock3 size={28}/><h3>No orders in this view</h3><p>Try another tab or keep browsing the latest finds.</p><Link className="account-primary-button" to="/">Explore products <ArrowRight size={15}/></Link></div>}
  </AccountShell>
}

function AddressesPage({ notify }) {
  const [addresses, setAddresses] = useState(readAddresses)
  const [editing, setEditing] = useState(null)
  const [formOpen, setFormOpen] = useState(false)
  const save = (next, message) => { setAddresses(next); localStorage.setItem('nexacart-addresses', JSON.stringify(next)); notify(message) }
  const submit = (event) => { event.preventDefault(); const fields = Object.fromEntries(new FormData(event.currentTarget)); const address = { ...fields, id: editing?.id || `addr-${Date.now()}`, isDefault: editing?.isDefault || addresses.length === 0 }; const next = editing ? addresses.map((item) => item.id === editing.id ? address : item) : [...addresses, address]; save(next, editing ? 'Address updated' : 'New address saved'); setEditing(null); setFormOpen(false) }
  const setDefault = (id) => save(addresses.map((item) => ({ ...item, isDefault: item.id === id })), 'Default delivery address updated')
  const remove = (id) => {
    const remaining = addresses.filter((item) => item.id !== id)
    if (addresses.find((item) => item.id === id)?.isDefault && remaining.length) remaining[0].isDefault = true
    save(remaining, 'Address removed')
  }
  return <AccountShell title="Delivery Addresses" subtitle="Choose where your next good find should arrive.">
    <div className="address-heading"><div><h3>Saved addresses <span>{addresses.length}</span></h3><p>These are stored in this browser on this device.</p></div><button className="account-primary-button" onClick={() => { setEditing(null); setFormOpen(!formOpen) }}><Plus size={16}/> Add new address</button></div>
    {formOpen && <form className="account-form address-form" onSubmit={submit}><div className="form-title"><h3>{editing ? 'Edit address' : 'Add a new address'}</h3><button type="button" onClick={() => { setFormOpen(false); setEditing(null) }} aria-label="Close address form"><X size={17}/></button></div><label>Full name<input name="name" defaultValue={editing?.name || 'Alex Morgan'} required/></label><label>Phone number<input name="phone" defaultValue={editing?.phone || ''} required/></label><label className="form-wide">Street address<input name="line" defaultValue={editing?.line || ''} required/></label><label>City<input name="city" defaultValue={editing?.city || ''} required/></label><label>State / region<input name="region" defaultValue={editing?.region || ''} required/></label><label>ZIP / postal code<input name="zip" defaultValue={editing?.zip || ''} required/></label><label>Address label<select name="type" defaultValue={editing?.type || 'Home'}><option>Home</option><option>Work</option><option>Other</option></select></label><div className="form-wide"><button className="account-primary-button" type="submit">Save address <ArrowRight size={15}/></button></div></form>}
    {addresses.length ? <div className="address-grid">{addresses.map((address) => <article className={`address-card ${address.isDefault ? 'default-address' : ''}`} key={address.id}><div className="address-card-top"><span className="address-type"><MapPin size={14}/>{address.type}</span>{address.isDefault && <span className="default-chip">DEFAULT</span>}</div><b>{address.name}</b><p>{address.line}<br/>{address.city}, {address.region} {address.zip}</p><span className="address-phone">{address.phone}</span><div className="address-actions"><button onClick={() => { setEditing(address); setFormOpen(true) }}><Pencil size={13}/> Edit</button><button onClick={() => remove(address.id)}>Remove</button>{!address.isDefault && <button onClick={() => setDefault(address.id)}>Make default</button>}</div></article>)}</div> : <div className="account-empty"><MapPin size={28}/><h3>No saved addresses yet</h3><p>Add an address to make your next order easier.</p></div>}
  </AccountShell>
}

function WishlistPage({ notify }) {
  const { items } = useWishlist()
  return <AccountShell title="My Wishlist" subtitle="The things you love, saved for another day."><div className="account-wishlist-grid">{items.length ? items.map((item) => <ProductCard key={item.id} product={item} onAdded={notify}/>) : <div className="account-empty wishlist-empty"><Heart size={28}/><h3>Your wishlist is ready for its first find</h3><p>Tap the heart on a product to save it here for later.</p><Link className="account-primary-button" to="/">Browse the collection <ArrowRight size={15}/></Link></div>}</div></AccountShell>
}

function HelpPage() {
  return <AccountShell title="Help & Support" subtitle="A little help goes a long way. Find answers and reach our team."><div className="help-cards"><a href="mailto:hello@nexacart.com?subject=Order%20support"><PackageCheck size={21}/><span><b>Order support</b><small>Questions about a demo order or delivery.</small></span><ArrowRight size={16}/></a><a href="mailto:hello@nexacart.com?subject=Returns"><ArrowDownLeft size={21}/><span><b>Returns & exchanges</b><small>Learn about our friendly returns policy.</small></span><ArrowRight size={16}/></a><a href="mailto:hello@nexacart.com"><CircleHelp size={21}/><span><b>Contact our team</b><small>We’re here weekdays, 9am–6pm.</small></span><ArrowRight size={16}/></a></div><div className="demo-notice support-notice"><ShieldCheck size={17}/><span>This storefront is a frontend-only demonstration. Contact links open your email application; support and courier systems are not connected.</span></div></AccountShell>
}

export default function AccountPage({ page = 'profile', notify }) {
  if (page === 'orders') return <OrdersPage/>
  if (page === 'addresses') return <AddressesPage notify={notify}/>
  if (page === 'wishlist') return <WishlistPage notify={notify}/>
  if (page === 'help') return <HelpPage/>
  return <ProfilePage notify={notify}/>
}
