import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Edit3,
  Eye,
  FileText,
  Filter,
  Plus,
  Search,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import "./management.css";

type Status = "Active" | "Inactive" | "Pending" | "Under Review" | "Approved" | "Rejected";

type UserRecord = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  status: Status;
  lastLogin: string;
};

type ProductRecord = {
  id: string;
  category: string;
  name: string;
  unit: string;
  nationalQuota: number;
  allocated: number;
  status: "Active" | "Inactive";
  description: string;
};

const usersSeed: UserRecord[] = [
  { id: "USR-1001", name: "Ahmad Al-Mansoori", email: "a.mansoori@authority.gov", phone: "+971 50 234 5678", company: "Import Quota Authority", role: "Trade Regulator", status: "Active", lastLogin: "16 Nov 2024, 09:14" },
  { id: "USR-1002", name: "Fatima Al-Habsi", email: "f.habsi@authority.gov", phone: "+971 50 411 2032", company: "Import Quota Authority", role: "Administrator", status: "Active", lastLogin: "16 Nov 2024, 08:42" },
  { id: "USR-1003", name: "Omar Rahman", email: "omar@alrashid.ae", phone: "+971 50 892 0121", company: "Al-Rashid Trading Co.", role: "Company Manager", status: "Active", lastLogin: "15 Nov 2024, 17:26" },
  { id: "USR-1004", name: "Leila Noor", email: "leila@gulfimport.ae", phone: "+971 55 221 4590", company: "Gulf Import Group", role: "Company User", status: "Active", lastLogin: "14 Nov 2024, 11:03" },
  { id: "USR-1005", name: "Yusuf Hassan", email: "y.hassan@nationaltrade.ae", phone: "+971 55 340 6211", company: "National Trade Corp.", role: "Company User", status: "Inactive", lastLogin: "02 Nov 2024, 15:45" },
];

const productsSeed: ProductRecord[] = [
  { id: "PRD-001", category: "Steel", name: "Hot Rolled Steel", unit: "Metric Ton", nationalQuota: 120000, allocated: 85400, status: "Active", description: "Industrial-grade hot rolled steel coils." },
  { id: "PRD-002", category: "Agriculture", name: "Milling Wheat", unit: "Metric Ton", nationalQuota: 80000, allocated: 62300, status: "Active", description: "Wheat for food processing and flour mills." },
  { id: "PRD-003", category: "Food", name: "Refined Palm Oil", unit: "Metric Ton", nationalQuota: 50000, allocated: 38100, status: "Active", description: "Refined edible palm oil." },
  { id: "PRD-004", category: "Energy", name: "Petroleum Products", unit: "Liter", nationalQuota: 150000, allocated: 124500, status: "Active", description: "Approved petroleum imports." },
  { id: "PRD-005", category: "Agriculture", name: "Rice", unit: "Metric Ton", nationalQuota: 40000, allocated: 29800, status: "Active", description: "Food-grade rice imports." },
  { id: "PRD-006", category: "Chemical", name: "Fertilizer", unit: "Metric Ton", nationalQuota: 25000, allocated: 18200, status: "Active", description: "Agricultural fertilizer products." },
];

const companies = [
  { id: "CMP-001", name: "Al-Rashid Trading Co.", license: "TL-2024-0042", contact: "Omar Rahman", allocated: 14200, used: 11400, product: "Hot Rolled Steel" },
  { id: "CMP-002", name: "Gulf Import Group", license: "TL-2024-0051", contact: "Leila Noor", allocated: 10000, used: 8600, product: "Milling Wheat" },
  { id: "CMP-003", name: "National Trade Corp.", license: "TL-2024-0068", contact: "Yusuf Hassan", allocated: 16000, used: 10100, product: "Refined Palm Oil" },
  { id: "CMP-004", name: "Eastern Commercial Ltd.", license: "TL-2024-0074", contact: "Mariam Khan", allocated: 35000, used: 17900, product: "Petroleum Products" },
];

const categories = ["Agriculture", "Food", "Steel", "Construction", "Medical", "Chemical", "Energy", "Industrial", "Others"];
const units = ["Metric Ton", "Kilogram", "Liter", "Piece", "Bag", "Box", "Container"];

function Badge({ status }: { status: Status | "Warning" | "Critical" }) {
  const tone = status === "Active" || status === "Approved"
    ? "success"
    : status === "Inactive" || status === "Rejected" || status === "Critical"
      ? "danger"
      : status === "Warning" || status === "Pending"
        ? "warning"
        : "info";
  return <span className={`mgmt-badge ${tone}`}>{status}</span>;
}

function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mgmt-panel ${className}`}>{children}</section>;
}

function Button({ children, variant = "secondary", onClick, type = "button", disabled = false }: { children: ReactNode; variant?: "primary" | "secondary" | "danger" | "quiet"; onClick?: () => void; type?: "button" | "submit"; disabled?: boolean }) {
  return <button type={type} disabled={disabled} onClick={onClick} className={`mgmt-button ${variant}`}>{children}</button>;
}

function PageHeading({ eyebrow, title, description, actions }: { eyebrow: string; title: string; description: string; actions?: ReactNode }) {
  return <div className="mgmt-heading">
    <div>
      <div className="mgmt-eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
    {actions && <div className="mgmt-heading-actions">{actions}</div>}
  </div>;
}

function SearchField({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
  return <label className="mgmt-search"><Search size={16} /><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} /></label>;
}

function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  return <div className="mgmt-modal-backdrop" role="presentation" onMouseDown={onClose}>
    <section className="mgmt-modal" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(event) => event.stopPropagation()}>
      <div className="mgmt-modal-header"><div><div className="mgmt-eyebrow">Administration</div><h3>{title}</h3></div><button className="mgmt-icon-button" onClick={onClose} aria-label="Close dialog"><X size={18} /></button></div>
      {children}
    </section>
  </div>;
}

function EmptyState({ title, text }: { title: string; text: string }) {
  return <div className="mgmt-empty"><FileText size={24} /><strong>{title}</strong><span>{text}</span></div>;
}

export function UserManagementView() {
  const [records, setRecords] = useState(usersSeed);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("All roles");
  const [status, setStatus] = useState("All statuses");
  const [editing, setEditing] = useState<UserRecord | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState("");
  const filtered = useMemo(() => records.filter((record) => {
    const matchesQuery = `${record.name} ${record.email} ${record.company} ${record.id}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (role === "All roles" || record.role === role) && (status === "All statuses" || record.status === status);
  }), [records, query, role, status]);

  const remove = (id: string) => {
    setRecords((current) => current.filter((record) => record.id !== id));
    setNotice("User record removed.");
  };

  const upsert = (form: Omit<UserRecord, "id" | "lastLogin">) => {
    if (editing) {
      setRecords((current) => current.map((record) => record.id === editing.id ? { ...record, ...form } : record));
      setNotice("User profile updated.");
    } else {
      setRecords((current) => [{ ...form, id: `USR-${1000 + current.length + 1}`, lastLogin: "Not signed in" }, ...current]);
      setNotice("User account created.");
    }
    setEditing(null);
    setShowForm(false);
  };

  return <div className="mgmt-page">
    <PageHeading eyebrow="Administration / Users" title="User Management" description="Manage authority users, company contacts, and their access to the quota platform." actions={<><Button variant="secondary" onClick={() => setNotice("User list export is ready for download.")}><Download size={15} />Export users</Button><Button variant="primary" onClick={() => { setEditing(null); setShowForm(true); }}><Plus size={15} />Add user</Button></>} />
    {notice && <div className="mgmt-notice"><CheckCircle2 size={16} />{notice}<button onClick={() => setNotice("")} aria-label="Dismiss message"><X size={15} /></button></div>}
    <Panel>
      <div className="mgmt-toolbar"><SearchField value={query} onChange={setQuery} placeholder="Search name, email, company, or ID" /><div className="mgmt-filters"><label><Filter size={14} /><select value={role} onChange={(event) => setRole(event.target.value)}><option>All roles</option><option>Administrator</option><option>Trade Regulator</option><option>Company Manager</option><option>Company User</option></select></label><label><select value={status} onChange={(event) => setStatus(event.target.value)}><option>All statuses</option><option>Active</option><option>Inactive</option></select></label></div></div>
      <div className="mgmt-table-wrap"><table className="mgmt-table"><thead><tr>{["User ID", "Full name", "Company", "Role", "Status", "Last login", "Actions"].map((heading) => <th key={heading}>{heading}</th>)}</tr></thead><tbody>{filtered.map((record) => <tr key={record.id}><td className="mgmt-code">{record.id}</td><td><strong>{record.name}</strong><span>{record.email}</span></td><td>{record.company}</td><td>{record.role}</td><td><Badge status={record.status} /></td><td className="mgmt-muted">{record.lastLogin}</td><td><div className="mgmt-row-actions"><button title="View user" onClick={() => setNotice(`${record.name} is an ${record.role}.`)}><Eye size={16} /></button><button title="Edit user" onClick={() => { setEditing(record); setShowForm(true); }}><Edit3 size={16} /></button><button title="Delete user" className="danger" onClick={() => remove(record.id)}><Trash2 size={16} /></button></div></td></tr>)}</tbody></table>{filtered.length === 0 && <EmptyState title="No users found" text="Try changing the search or filters." />}</div>
      <div className="mgmt-pagination"><span>Showing {filtered.length} of {records.length} users</span><div><button disabled><ChevronLeft size={15} /></button><button className="active">1</button><button disabled><ChevronRight size={15} /></button></div></div>
    </Panel>
    {showForm && <UserForm initial={editing} onCancel={() => { setEditing(null); setShowForm(false); }} onSubmit={upsert} />}
  </div>;
}

function UserForm({ initial, onCancel, onSubmit }: { initial: UserRecord | null; onCancel: () => void; onSubmit: (form: Omit<UserRecord, "id" | "lastLogin">) => void }) {
  const [form, setForm] = useState({ name: initial?.name ?? "", email: initial?.email ?? "", phone: initial?.phone ?? "", company: initial?.company ?? "", role: initial?.role ?? "Company User", password: "", confirmPassword: "", status: initial?.status ?? "Active" as Status });
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const submit = (event: FormEvent) => { event.preventDefault(); if (form.password && form.password !== form.confirmPassword) return; const { password: _password, confirmPassword: _confirmPassword, ...user } = form; onSubmit(user); };
  return <Modal title={initial ? "Edit user" : "Add user"} onClose={onCancel}><form className="mgmt-form" onSubmit={submit}><div className="mgmt-form-grid"><label>Full name<input required value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="e.g. Aisha Al-Habsi" /></label><label>Email<input required type="email" value={form.email} onChange={(event) => update("email", event.target.value)} placeholder="name@organisation.gov" /></label><label>Phone number<input required value={form.phone} onChange={(event) => update("phone", event.target.value)} placeholder="+971 50 000 0000" /></label><label>Company<input required value={form.company} onChange={(event) => update("company", event.target.value)} placeholder="Company or department" /></label><label>Role<select value={form.role} onChange={(event) => update("role", event.target.value)}><option>Administrator</option><option>Trade Regulator</option><option>Company Manager</option><option>Company User</option></select></label><label>Status<select value={form.status} onChange={(event) => update("status", event.target.value)}><option>Active</option><option>Inactive</option></select></label><label>Password<input required={!initial} type="password" value={form.password} onChange={(event) => update("password", event.target.value)} placeholder={initial ? "Leave blank to retain" : "Create password"} /></label><label>Confirm password<input required={!initial || Boolean(form.password)} type="password" value={form.confirmPassword} onChange={(event) => update("confirmPassword", event.target.value)} placeholder="Confirm password" /></label></div><div className="mgmt-form-actions"><Button variant="secondary" onClick={onCancel}>Cancel</Button><Button type="submit" variant="primary">{initial ? "Save changes" : "Create user"}</Button></div></form></Modal>;
}

export function ProductManagementView() {
  const [records, setRecords] = useState(productsSeed);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<ProductRecord | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState("");
  const filtered = useMemo(() => records.filter((record) => `${record.category} ${record.name} ${record.unit}`.toLowerCase().includes(query.toLowerCase())), [records, query]);
  const upsert = (form: Omit<ProductRecord, "id" | "allocated">) => {
    if (editing) { setRecords((current) => current.map((record) => record.id === editing.id ? { ...record, ...form } : record)); setNotice("Product updated."); }
    else { setRecords((current) => [{ ...form, id: `PRD-${String(current.length + 1).padStart(3, "0")}`, allocated: 0 }, ...current]); setNotice("Product created and ready for quota setup."); }
    setEditing(null); setShowForm(false);
  };
  return <div className="mgmt-page">
    <PageHeading eyebrow="Administration / Products" title="Product Management" description="Maintain regulated import products, their units of measurement, and national quota availability." actions={<><Button variant="secondary" onClick={() => setNotice("Product report export is ready for download.")}><Download size={15} />Export products</Button><Button variant="primary" onClick={() => { setEditing(null); setShowForm(true); }}><Plus size={15} />Add product</Button></>} />
    {notice && <div className="mgmt-notice"><CheckCircle2 size={16} />{notice}<button onClick={() => setNotice("")} aria-label="Dismiss message"><X size={15} /></button></div>}
    <Panel><div className="mgmt-toolbar"><SearchField value={query} onChange={setQuery} placeholder="Search products or categories" /></div><div className="mgmt-table-wrap"><table className="mgmt-table"><thead><tr>{["Product category", "Product name", "Unit", "National quota", "Allocated", "Remaining", "Status", "Actions"].map((heading) => <th key={heading}>{heading}</th>)}</tr></thead><tbody>{filtered.map((record) => { const remaining = record.nationalQuota - record.allocated; return <tr key={record.id}><td>{record.category}</td><td><strong>{record.name}</strong><span>{record.description}</span></td><td>{record.unit}</td><td className="mgmt-code">{record.nationalQuota.toLocaleString()}</td><td className="mgmt-code">{record.allocated.toLocaleString()}</td><td><strong className={remaining / record.nationalQuota < .2 ? "mgmt-danger-text" : ""}>{remaining.toLocaleString()}</strong><div className="mgmt-meter"><span style={{ width: `${(record.allocated / record.nationalQuota) * 100}%` }} /></div></td><td><Badge status={record.status} /></td><td><div className="mgmt-row-actions"><button title="Edit product" onClick={() => { setEditing(record); setShowForm(true); }}><Edit3 size={16} /></button><button title="Archive product" className="danger" onClick={() => { setRecords((current) => current.filter((product) => product.id !== record.id)); setNotice("Product archived."); }}><Trash2 size={16} /></button></div></td></tr>; })}</tbody></table>{filtered.length === 0 && <EmptyState title="No products found" text="Try a different product or category search." />}</div><div className="mgmt-pagination"><span>Showing {filtered.length} of {records.length} products</span><div><button disabled><ChevronLeft size={15} /></button><button className="active">1</button><button disabled><ChevronRight size={15} /></button></div></div></Panel>
    {showForm && <ProductForm initial={editing} onCancel={() => { setEditing(null); setShowForm(false); }} onSubmit={upsert} />}
  </div>;
}

function ProductForm({ initial, onCancel, onSubmit }: { initial: ProductRecord | null; onCancel: () => void; onSubmit: (form: Omit<ProductRecord, "id" | "allocated">) => void }) {
  const [form, setForm] = useState({ category: initial?.category ?? "Agriculture", name: initial?.name ?? "", unit: initial?.unit ?? "Metric Ton", nationalQuota: String(initial?.nationalQuota ?? ""), description: initial?.description ?? "", status: initial?.status ?? "Active" as "Active" | "Inactive" });
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const submit = (event: FormEvent) => { event.preventDefault(); onSubmit({ ...form, nationalQuota: Number(form.nationalQuota) }); };
  return <Modal title={initial ? "Edit product" : "Add product"} onClose={onCancel}><form className="mgmt-form" onSubmit={submit}><div className="mgmt-form-grid"><label>Product category<select value={form.category} onChange={(event) => update("category", event.target.value)}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label><label>Product name<input required value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="e.g. Hot Rolled Steel" /></label><label>Measurement unit<select value={form.unit} onChange={(event) => update("unit", event.target.value)}>{units.map((unit) => <option key={unit}>{unit}</option>)}</select></label><label>National quota<input required min="0" type="number" value={form.nationalQuota} onChange={(event) => update("nationalQuota", event.target.value)} placeholder="0" /></label><label className="mgmt-span-two">Description<textarea value={form.description} onChange={(event) => update("description", event.target.value)} placeholder="Describe the regulated product and its purpose." rows={3} /></label><label>Status<select value={form.status} onChange={(event) => update("status", event.target.value)}><option>Active</option><option>Inactive</option></select></label></div><div className="mgmt-form-actions"><Button variant="secondary" onClick={onCancel}>Cancel</Button><Button type="submit" variant="primary">{initial ? "Save changes" : "Create product"}</Button></div></form></Modal>;
}

export function CompaniesView({ initialTab = "Overview" }: { initialTab?: "Overview" | "Company Details" | "Quota Allocation" | "Quota History" | "Quota Requests" }) {
  const tabs = ["Overview", "Company Details", "Quota Allocation", "Quota History", "Quota Requests"] as const;
  const [tab, setTab] = useState<typeof tabs[number]>(initialTab);
  const [selected, setSelected] = useState(companies[1].id);
  const [requests, setRequests] = useState([
    { id: "REQ-2024-016", company: "Gulf Import Group", current: 10000, remaining: 1400, requested: 4500, reason: "Seasonal food demand forecast", date: "15 Nov 2024", status: "Pending" as Status },
    { id: "REQ-2024-015", company: "National Trade Corp.", current: 16000, remaining: 5900, requested: 6000, reason: "Confirmed supplier order", date: "12 Nov 2024", status: "Under Review" as Status },
    { id: "REQ-2024-014", company: "Al-Rashid Trading Co.", current: 14200, remaining: 2800, requested: 3000, reason: "Infrastructure contract extension", date: "07 Nov 2024", status: "Approved" as Status },
  ]);
  const [notice, setNotice] = useState("");
  const activeCompany = companies.find((company) => company.id === selected) ?? companies[0];
  const remaining = activeCompany.allocated - activeCompany.used;
  const remainingPercent = Math.round((remaining / activeCompany.allocated) * 100);
  const updateRequest = (id: string, status: Status) => { setRequests((current) => current.map((request) => request.id === id ? { ...request, status } : request)); setNotice(`Request ${status.toLowerCase()}.`); };
  return <div className="mgmt-page">
    <PageHeading eyebrow="Administration / Companies" title="Companies" description="A single workspace for company records, allocations, utilization monitoring, and quota requests." actions={<Button variant="primary" onClick={() => setTab("Quota Allocation")}><Plus size={15} />Allocate quota</Button>} />
    {notice && <div className="mgmt-notice"><CheckCircle2 size={16} />{notice}<button onClick={() => setNotice("")} aria-label="Dismiss message"><X size={15} /></button></div>}
    <div className="mgmt-tabs" role="tablist">{tabs.map((item) => <button key={item} role="tab" aria-selected={tab === item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>{item}</button>)}</div>
    {tab === "Overview" && <CompaniesOverview onSelect={(id) => { setSelected(id); setTab("Company Details"); }} />}
    {tab === "Company Details" && <CompanyDetails company={activeCompany} remaining={remaining} remainingPercent={remainingPercent} onAllocate={() => setTab("Quota Allocation")} />}
    {tab === "Quota Allocation" && <AllocationForm onAllocated={() => { setNotice("Quota allocation saved and company monitoring has been updated."); setTab("Quota History"); }} />}
    {tab === "Quota History" && <QuotaHistory />}
    {tab === "Quota Requests" && <QuotaRequests requests={requests} onUpdate={updateRequest} />}
  </div>;
}

function CompaniesOverview({ onSelect }: { onSelect: (id: string) => void }) {
  return <Panel><div className="mgmt-company-overview"><div><div className="mgmt-summary-grid">{[{ label: "Registered companies", value: "47", icon: <Building2 size={18} /> }, { label: "Quota at risk", value: "2", icon: <AlertTriangle size={18} /> }, { label: "Open quota requests", value: "2", icon: <FileText size={18} /> }].map((item) => <div className="mgmt-summary-card" key={item.label}><span>{item.icon}</span><strong>{item.value}</strong><small>{item.label}</small></div>)}</div><div className="mgmt-table-wrap"><table className="mgmt-table"><thead><tr>{["Company", "License", "Product", "Allocated", "Used", "Remaining", "Alert", ""].map((heading) => <th key={heading}>{heading}</th>)}</tr></thead><tbody>{companies.map((company) => { const remaining = company.allocated - company.used; const percent = Math.round(remaining / company.allocated * 100); const level = percent <= 15 ? "Critical" : percent <= 20 ? "Warning" : null; return <tr key={company.id}><td><strong>{company.name}</strong><span>{company.contact}</span></td><td className="mgmt-code">{company.license}</td><td>{company.product}</td><td className="mgmt-code">{company.allocated.toLocaleString()} MT</td><td className="mgmt-code">{company.used.toLocaleString()} MT</td><td><strong className={level ? "mgmt-danger-text" : ""}>{remaining.toLocaleString()} MT</strong><div className="mgmt-meter"><span className={level === "Critical" ? "danger" : level === "Warning" ? "warning" : ""} style={{ width: `${100 - percent}%` }} /></div></td><td>{level ? <Badge status={level} /> : <span className="mgmt-muted">Normal</span>}</td><td><button className="mgmt-text-button" onClick={() => onSelect(company.id)}>View</button></td></tr>; })}</tbody></table></div></div></div></Panel>;
}

function CompanyDetails({ company, remaining, remainingPercent, onAllocate }: { company: typeof companies[number]; remaining: number; remainingPercent: number; onAllocate: () => void }) {
  const level = remainingPercent <= 15 ? "Critical" : remainingPercent <= 20 ? "Warning" : null;
  return <div className="mgmt-company-layout"><Panel><div className="mgmt-company-header"><div className="mgmt-company-avatar">{company.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div><div><h3>{company.name}</h3><p>{company.license} · {company.contact}</p></div><Button variant="primary" onClick={onAllocate}>Allocate quota</Button></div><div className="mgmt-detail-grid"><div><span>Primary product</span><strong>{company.product}</strong></div><div><span>Allocated quota</span><strong>{company.allocated.toLocaleString()} MT</strong></div><div><span>Used quota</span><strong>{company.used.toLocaleString()} MT</strong></div><div><span>Remaining quota</span><strong className={level ? "mgmt-danger-text" : ""}>{remaining.toLocaleString()} MT ({remainingPercent}%)</strong></div></div>{level && <div className={`mgmt-alert ${level.toLowerCase()}`}><AlertTriangle size={18} /><div><strong>{level} quota alert</strong><span>{company.name} has only {remainingPercent}% quota remaining. Review its allocation request before further import approval.</span></div><Badge status={level} /></div>}</Panel><Panel><div className="mgmt-section-title"><div><h3>Utilization</h3><p>{company.used.toLocaleString()} of {company.allocated.toLocaleString()} MT used</p></div><strong>{100 - remainingPercent}%</strong></div><div className="mgmt-large-meter"><span style={{ width: `${100 - remainingPercent}%` }} /></div></Panel></div>;
}

function AllocationForm({ onAllocated }: { onAllocated: () => void }) {
  const [form, setForm] = useState({ product: "Milling Wheat", company: "Gulf Import Group", quantity: "", remarks: "" });
  const company = companies.find((item) => item.name === form.company) ?? companies[1];
  const national = productsSeed.find((product) => product.name === form.product) ?? productsSeed[1];
  const available = national.nationalQuota - national.allocated;
  const quantity = Number(form.quantity) || 0;
  const valid = quantity > 0 && quantity <= available;
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const submit = (event: FormEvent) => { event.preventDefault(); if (valid) onAllocated(); };
  return <Panel className="mgmt-allocation"><form className="mgmt-form" onSubmit={submit}><div className="mgmt-form-section"><div><span>01</span><div><h3>Product information</h3><p>Select the regulated import product.</p></div></div><select value={form.product} onChange={(event) => update("product", event.target.value)}>{productsSeed.map((product) => <option key={product.id}>{product.name}</option>)}</select></div><div className="mgmt-form-section"><div><span>02</span><div><h3>National quota information</h3><p>Availability is calculated from the approved national quota.</p></div></div><div className="mgmt-compact-stats"><div><span>National quota</span><strong>{national.nationalQuota.toLocaleString()} {national.unit}</strong></div><div><span>Allocated</span><strong>{national.allocated.toLocaleString()} {national.unit}</strong></div><div><span>Available</span><strong>{available.toLocaleString()} {national.unit}</strong></div></div></div><div className="mgmt-form-section"><div><span>03</span><div><h3>Company selection</h3><p>Choose the company receiving this allocation.</p></div></div><select value={form.company} onChange={(event) => update("company", event.target.value)}>{companies.map((item) => <option key={item.id}>{item.name}</option>)}</select></div><div className="mgmt-form-section"><div><span>04</span><div><h3>Quantity allocation</h3><p>Allocate against the national quota. Company utilization is shown for context.</p></div></div><div className="mgmt-form-grid"><label>Allocation quantity ({national.unit})<input required min="1" max={available} type="number" value={form.quantity} onChange={(event) => update("quantity", event.target.value)} placeholder={`Maximum ${available.toLocaleString()}`} /></label><div className="mgmt-company-context"><span>{company.name}</span><strong>{(company.allocated - company.used).toLocaleString()} MT currently remaining</strong></div></div>{form.quantity && <div className={valid ? "mgmt-validation valid" : "mgmt-validation invalid"}>{valid ? <CheckCircle2 size={17} /> : <AlertTriangle size={17} />}{valid ? `${(available - quantity).toLocaleString()} ${national.unit} will remain in the national quota.` : "This allocation exceeds available national quota."}</div>}</div><div className="mgmt-form-section"><div><span>05</span><div><h3>Remarks</h3><p>Add a decision note for the audit trail.</p></div></div><textarea value={form.remarks} onChange={(event) => update("remarks", event.target.value)} rows={4} placeholder="Enter allocation rationale or conditions." /></div><div className="mgmt-form-actions"><Button variant="secondary" onClick={() => setForm({ product: "Milling Wheat", company: "Gulf Import Group", quantity: "", remarks: "" })}>Clear</Button><Button type="submit" variant="primary" disabled={!valid}>Submit allocation</Button></div></form></Panel>;
}

function QuotaHistory() {
  const rows = [{ id: "ALC-0421", company: "Gulf Import Group", product: "Milling Wheat", quantity: "8,000 MT", date: "16 Nov 2024", status: "Approved" as Status }, { id: "ALC-0420", company: "National Trade Corp.", product: "Refined Palm Oil", quantity: "6,000 MT", date: "15 Nov 2024", status: "Approved" as Status }, { id: "ALC-0419", company: "Al-Rashid Trading Co.", product: "Hot Rolled Steel", quantity: "3,000 MT", date: "14 Nov 2024", status: "Approved" as Status }];
  return <Panel><div className="mgmt-table-wrap"><table className="mgmt-table"><thead><tr>{["Allocation ID", "Company", "Product", "Quantity", "Decision date", "Status"].map((heading) => <th key={heading}>{heading}</th>)}</tr></thead><tbody>{rows.map((row) => <tr key={row.id}><td className="mgmt-code">{row.id}</td><td><strong>{row.company}</strong></td><td>{row.product}</td><td className="mgmt-code">{row.quantity}</td><td>{row.date}</td><td><Badge status={row.status} /></td></tr>)}</tbody></table></div></Panel>;
}

function QuotaRequests({ requests, onUpdate }: { requests: { id: string; company: string; current: number; remaining: number; requested: number; reason: string; date: string; status: Status }[]; onUpdate: (id: string, status: Status) => void }) {
  return <Panel><div className="mgmt-request-list">{requests.map((request) => <article className="mgmt-request" key={request.id}><div className="mgmt-request-top"><div><span className="mgmt-code">{request.id}</span><h3>{request.company}</h3><p>{request.reason}</p></div><Badge status={request.status} /></div><div className="mgmt-request-metrics"><div><span>Current allocation</span><strong>{request.current.toLocaleString()} MT</strong></div><div><span>Remaining quota</span><strong className={request.remaining / request.current <= .15 ? "mgmt-danger-text" : ""}>{request.remaining.toLocaleString()} MT</strong></div><div><span>Requested increase</span><strong>+{request.requested.toLocaleString()} MT</strong></div><div><span>Request date</span><strong>{request.date}</strong></div></div>{request.status === "Pending" || request.status === "Under Review" ? <div className="mgmt-request-actions"><Button variant="secondary" onClick={() => onUpdate(request.id, "Under Review")}>Request information</Button><Button variant="danger" onClick={() => onUpdate(request.id, "Rejected")}>Reject</Button><Button variant="primary" onClick={() => onUpdate(request.id, "Approved")}>Approve request</Button></div> : null}</article>)}</div></Panel>;
}

export function RolesManagementView() {
  const [permissions, setPermissions] = useState<Record<string, boolean>>({ Dashboard: true, Users: true, Products: true, Companies: true, "Import Transactions": true, Reports: true, Settings: false });
  return <div className="mgmt-page"><PageHeading eyebrow="Administration / Roles" title="Roles & Permissions" description="Configure role-based access for the authority and company users." /><div className="mgmt-roles-grid"><Panel><div className="mgmt-section-title"><div><h3>System roles</h3><p>Access profiles currently in use.</p></div><Users size={18} /></div>{[["Administrator", "Full platform access", "3 users"], ["Trade Regulator", "Quota, allocation and approval access", "12 users"], ["Company Manager", "Company records and quota requests", "28 users"], ["Company User", "Read and submit quota requests", "46 users"]].map(([role, description, count]) => <div className="mgmt-role" key={role}><div><strong>{role}</strong><span>{description}</span></div><small>{count}</small></div>)}</Panel><Panel><div className="mgmt-section-title"><div><h3>Trade Regulator permissions</h3><p>Choose which modules this role can access.</p></div></div><div className="mgmt-permission-list">{Object.entries(permissions).map(([module, allowed]) => <label key={module}><span>{module}</span><input type="checkbox" checked={allowed} onChange={() => setPermissions((current) => ({ ...current, [module]: !allowed }))} /></label>)}</div></Panel></div></div>;
}
