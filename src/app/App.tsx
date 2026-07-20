import { useState } from "react";
import {
  LayoutDashboard, Users, Shield, Package, Globe, DollarSign, Building2,
  BarChart3, Bell, Settings, Search, ChevronDown, ChevronRight,
  Plus, Download, Filter, Upload, MoreVertical, Clock, TrendingUp,
  AlertTriangle, LogOut, Mail, CheckCircle, XCircle, ArrowRight,
  Printer, RefreshCw, FileText, Truck, Layers, FileBarChart,
  X, Eye, Check, Edit,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import mozambiqueFlag from "../assets/123.png";

// ─── Palette ──────────────────────────────────────────────────────────────────
const C = {
  // Primary Brand
  gold:      "#2563EB",   // Primary Blue
  goldDim:   "#1D4ED8",
  goldA10:   "rgba(37,99,235,0.10)",
  goldA20:   "rgba(37,99,235,0.20)",

  // Layout
  bg:        "#F8FAFC",
  card:      "#FFFFFF",
  sidebar:   "#0F172A",
  border:    "#E2E8F0",

  // Typography
  text:      "#0F172A",
  muted:     "#64748B",
  dim:       "#CBD5E1",

  // Status
  green:     "#22C55E",
  greenA:    "rgba(34,197,94,0.12)",

  red:       "#EF4444",
  redA:      "rgba(239,68,68,0.12)",

  yellow:    "#F59E0B",
  yellowA:   "rgba(245,158,11,0.12)",

  blue:      "#2563EB",
  blueA:     "rgba(37,99,235,0.12)",

  // Tables & Inputs
  row:        "#F8FAFC",
  inp:        "#FFFFFF",
};

const PIE_COLORS = [
  C.blue,
  C.green,
  "#06B6D4",
  "#8B5CF6",
  C.yellow,
  "#EC4899",
];
// ─── Data ─────────────────────────────────────────────────────────────────────
const monthlyTrend = [
  { month: "Jan", Imports: 38200, Quota: 50000 },
  { month: "Feb", Imports: 41500, Quota: 50000 },
  { month: "Mar", Imports: 35800, Quota: 50000 },
  { month: "Apr", Imports: 48200, Quota: 50000 },
  { month: "May", Imports: 44100, Quota: 50000 },
  { month: "Jun", Imports: 39600, Quota: 50000 },
  { month: "Jul", Imports: 52300, Quota: 60000 },
  { month: "Aug", Imports: 47800, Quota: 60000 },
  { month: "Sep", Imports: 43200, Quota: 60000 },
  { month: "Oct", Imports: 55100, Quota: 60000 },
  { month: "Nov", Imports: 49700, Quota: 60000 },
  { month: "Dec", Imports: 44300, Quota: 60000 },
];

const productData = [
  { product: "Steel",     Imported: 85400,  Remaining: 34600 },
  { product: "Wheat",     Imported: 62300,  Remaining: 17700 },
  { product: "Palm Oil",  Imported: 38100,  Remaining: 11900 },
  { product: "Petroleum", Imported: 124500, Remaining: 25500 },
  { product: "Rice",      Imported: 29800,  Remaining: 10200 },
  { product: "Fertilizer",Imported: 18200,  Remaining: 6800  },
  { product: "Machinery", Imported: 41700,  Remaining: 13300 },
];

const countryPie = [
  { name: "China",   value: 142300 },
  { name: "India",   value: 84200  },
  { name: "USA",     value: 61800  },
  { name: "Germany", value: 48500  },
  { name: "Brazil",  value: 35200  },
  { name: "Others",  value: 67900  },
];

const quotaUtil = [
  { product: "Petroleum",  util: 83.0 },
  { product: "Wheat",      util: 77.9 },
  { product: "Palm Oil",   util: 76.2 },
  { product: "Machinery",  util: 75.8 },
  { product: "Rice",       util: 74.5 },
  { product: "Fertilizer", util: 72.8 },
  { product: "Steel",      util: 71.2 },
];

const currencyData = [
  { currency: "USD", Value: 1240.5 },
  { currency: "EUR", Value: 842.3  },
  { currency: "CNY", Value: 628.7  },
  { currency: "GBP", Value: 312.4  },
  { currency: "JPY", Value: 184.2  },
  { currency: "AED", Value: 95.8   },
];

const topCompanies = [
  { company: "Al-Rashid Trading Co.",    Imports: 58400 },
  { company: "Gulf Import Group",        Imports: 47200 },
  { company: "National Trade Corp.",     Imports: 41800 },
  { company: "Eastern Commercial Ltd.", Imports: 35600 },
  { company: "Al-Noor Enterprises",     Imports: 28900 },
];

const transactions = [
  { license: "IMP-2024-0891", company: "Al-Rashid Trading Co.",    product: "Steel",      quantity: "2,400 MT",  country: "China",   supplier: "Baosteel Group",   status: "Approved",     remaining: "14,200 MT" },
  { license: "IMP-2024-0892", company: "Gulf Import Group",        product: "Wheat",      quantity: "1,800 MT",  country: "USA",     supplier: "ADM Corp.",         status: "Pending",      remaining: "8,400 MT"  },
  { license: "IMP-2024-0893", company: "National Trade Corp.",     product: "Palm Oil",   quantity: "950 MT",    country: "India",   supplier: "Ruchi Soya",        status: "Approved",     remaining: "5,100 MT"  },
  { license: "IMP-2024-0894", company: "Eastern Commercial Ltd.", product: "Petroleum",  quantity: "5,200 MT",  country: "Russia",  supplier: "Rosneft Trading",   status: "Under Review", remaining: "28,700 MT" },
  { license: "IMP-2024-0895", company: "Al-Noor Enterprises",     product: "Rice",       quantity: "3,100 MT",  country: "India",   supplier: "KRBL Ltd.",         status: "Approved",     remaining: "11,900 MT" },
  { license: "IMP-2024-0896", company: "Pacific Trade Alliance",  product: "Fertilizer", quantity: "820 MT",    country: "Germany", supplier: "BASF SE",           status: "Rejected",     remaining: "6,800 MT"  },
  { license: "IMP-2024-0897", company: "Continental Imports",     product: "Machinery",  quantity: "480 MT",    country: "Japan",   supplier: "Mitsubishi Corp.",  status: "Pending",      remaining: "13,300 MT" },
];

const nationalQuotas = [
  { product: "Steel",      quota: 120000, allocated: 85400,  imported: 68200, remaining: 51800, validity: "31 Dec 2024", status: "Active"   },
  { product: "Wheat",      quota: 80000,  allocated: 62300,  imported: 48100, remaining: 31900, validity: "31 Dec 2024", status: "Active"   },
  { product: "Palm Oil",   quota: 50000,  allocated: 38100,  imported: 29400, remaining: 20600, validity: "31 Dec 2024", status: "Active"   },
  { product: "Petroleum",  quota: 150000, allocated: 124500, imported: 98200, remaining: 51800, validity: "31 Dec 2024", status: "Active"   },
  { product: "Rice",       quota: 40000,  allocated: 29800,  imported: 22400, remaining: 17600, validity: "31 Dec 2024", status: "Active"   },
  { product: "Fertilizer", quota: 25000,  allocated: 18200,  imported: 14100, remaining: 10900, validity: "30 Jun 2024", status: "Expiring" },
  { product: "Machinery",  quota: 55000,  allocated: 41700,  imported: 32800, remaining: 22200, validity: "31 Dec 2024", status: "Active"   },
  { product: "Sugar",      quota: 35000,  allocated: 0,      imported: 0,     remaining: 35000, validity: "31 Dec 2024", status: "Pending"  },
];

const companyTx = [
  { license: "IMP-2024-0891", product: "Steel", quantity: "2,400 MT", country: "China",   supplier: "Baosteel Group",  date: "12 Nov 2024", status: "Approved", value: "$1.24M" },
  { license: "IMP-2024-0878", product: "Steel", quantity: "1,800 MT", country: "Japan",   supplier: "Nippon Steel",    date: "28 Oct 2024", status: "Approved", value: "$948K"  },
  { license: "IMP-2024-0862", product: "Steel", quantity: "3,200 MT", country: "China",   supplier: "Baosteel Group",  date: "14 Oct 2024", status: "Approved", value: "$1.67M" },
  { license: "IMP-2024-0855", product: "Steel", quantity: "1,100 MT", country: "Germany", supplier: "ThyssenKrupp",    date: "02 Oct 2024", status: "Rejected", value: "$612K"  },
  { license: "IMP-2024-0841", product: "Steel", quantity: "2,900 MT", country: "China",   supplier: "Baosteel Group",  date: "18 Sep 2024", status: "Approved", value: "$1.51M" },
];

const MODULES = [
  "Dashboard","Products","Companies","Countries","Currency",
  "Users","Roles & Permissions","National Quotas","Company Quotas",
  "Quota Allocation","Import Transactions","Pending Imports",
  "Approved Imports","Reports","Audit Logs","Notifications","System Settings",
];

const DEFAULT_PERMS: Record<string,boolean> = {
  Dashboard: true, Products: true, Companies: true, Countries: true, Currency: true,
  Users: false, "Roles & Permissions": false, "National Quotas": true,
  "Company Quotas": true, "Quota Allocation": true, "Import Transactions": true,
  "Pending Imports": true, "Approved Imports": true, Reports: true,
  "Audit Logs": false, Notifications: true, "System Settings": false,
};

// ─── Shared atoms ─────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { bg: string; fg: string }> = {
    Approved: { bg: "#DCFCE7", fg: "#16A34A" },
    Active: { bg: "#DCFCE7", fg: "#16A34A" },

    Pending: { bg: "#FEF3C7", fg: "#D97706" },
    Expiring: { bg: "#FEF3C7", fg: "#D97706" },

    "Under Review": { bg: "#DBEAFE", fg: "#2563EB" },

    Rejected: { bg: "#FEE2E2", fg: "#DC2626" },
    Inactive: { bg: "#FEE2E2", fg: "#DC2626" },
  };

  const s = map[status] ?? {
    bg: "#F1F5F9",
    fg: C.muted,
  };

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "6px 12px",
        borderRadius: 999,
        background: s.bg,
        color: s.fg,
        fontSize: 12,
        fontWeight: 600,
        border: "1px solid transparent",
      }}
    >
      {status}
    </span>
  );
}

function Tip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;

  return (
    <div
      style={{
        background: "#FFFFFF",
        border: `1px solid ${C.border}`,
        borderRadius: 14,
        padding: "12px 16px",
        boxShadow: "0 10px 25px rgba(15,23,42,.08)",
      }}
    >
      {label && (
        <p
          style={{
            color: C.muted,
            fontSize: 11,
            marginBottom: 8,
          }}
        >
          {label}
        </p>
      )}

      {payload.map((e: any, i: number) => (
        <p
          key={i}
          style={{
            color: e.color ?? C.blue,
            fontSize: 13,
            fontWeight: 600,
            margin: "4px 0",
          }}
        >
          {e.name}:{" "}
          {typeof e.value === "number"
            ? e.value.toLocaleString()
            : e.value}
        </p>
      ))}
    </div>
  );
}

function Box({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 20,
        boxShadow: "0 8px 30px rgba(15,23,42,.06)",
        overflow: "hidden",
        transition: "all .25s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function BoxHead({
  title,
  action,
}: {
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 24px",
        borderBottom: `1px solid ${C.border}`,
      }}
    >
      <span
        style={{
          color: C.text,
          fontSize: 16,
          fontWeight: 700,
        }}
      >
        {title}
      </span>

      {action}
    </div>
  );
}

function Btn({
  children,
  gold,
  sm,
  style,
  onClick,
}: {
  children: React.ReactNode;
  gold?: boolean;
  sm?: boolean;
  style?: React.CSSProperties;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,

        cursor: "pointer",

        padding: sm ? "8px 14px" : "11px 18px",

        fontSize: sm ? 12 : 13,

        fontWeight: 600,

        borderRadius: 12,

        transition: "all .25s ease",

        background: gold ? C.blue : "#FFFFFF",

        color: gold ? "#FFFFFF" : C.text,

        border: gold
          ? "none"
          : `1px solid ${C.border}`,

        boxShadow: gold
          ? "0 10px 20px rgba(37,99,235,.20)"
          : "none",

        ...style,
      }}
    >
      {children}
    </button>
  );
}

const inp: React.CSSProperties = {
  width: "100%",

  background: "#FFFFFF",

  border: `1px solid ${C.border}`,

  borderRadius: 12,

  padding: "12px 16px",

  color: C.text,

  fontSize: 14,

  outline: "none",

  boxSizing: "border-box",

  transition: "all .2s ease",
};

const lbl: React.CSSProperties = {
  color: C.muted,

  fontSize: 11,

  fontWeight: 600,

  marginBottom: 8,

  display: "block",
};
// ─── Sidebar ──────────────────────────────────────────────────────────────────
const NAV = [
  { section: null, items:[{ id:"dashboard", label:"Dashboard", icon:LayoutDashboard }] },
  { section:"Administration", items:[
    { id:"users",     label:"Users",              icon:Users    },
    { id:"roles",     label:"Roles & Permissions",icon:Shield   },
    { id:"products",  label:"Products",           icon:Package  },
    { id:"countries", label:"Countries",          icon:Globe    },
    { id:"currency",  label:"Currency",           icon:DollarSign },
    { id:"companies", label:"Companies",          icon:Building2 },
  ]},
  { section:"Quota Management", items:[
    { id:"national-quota",    label:"National Quotas",  icon:Layers      },
    { id:"company-quota",     label:"Company Quotas",   icon:Building2   },
    { id:"quota-allocation",  label:"Quota Allocation", icon:ArrowRight  },
  ]},
  { section:"Import Management", items:[
    { id:"import-transactions", label:"Import Transactions", icon:Truck       },
    { id:"pending-imports",     label:"Pending Imports",     icon:Clock       },
    { id:"approved-imports",    label:"Approved Imports",    icon:CheckCircle },
  ]},
  { section:"Reports", items:[
    { id:"reports",              label:"Product Reports",      icon:FileBarChart },
    { id:"company-reports",      label:"Company Reports",      icon:FileBarChart },
    { id:"country-reports",      label:"Country Reports",      icon:FileBarChart },
    { id:"supplier-reports",     label:"Supplier Reports",     icon:FileBarChart },
    { id:"currency-reports",     label:"Currency Reports",     icon:FileBarChart },
    { id:"import-value-reports", label:"Import Value Reports", icon:FileBarChart },
  ]},
  { section:null, items:[
    { id:"audit",         label:"Audit & Logs",  icon:FileText  },
    { id:"notifications", label:"Notifications", icon:Bell      },
    { id:"settings",      label:"System Settings",icon:Settings },
  ]},
];

function Sidebar({ active, setActive }: { active:string; setActive:(p:string)=>void }) {
  const [open, setOpen] = useState<Record<string,boolean>>({
    Administration:true, "Quota Management":true, "Import Management":true, Reports:false,
  });
  return (
    <div
  style={{
    width: 290,
    minWidth: 290,
    height: "100vh",

    display: "flex",
    flexDirection: "column",

    background: C.sidebar,

    borderRight: `1px solid ${C.border}`,

    boxShadow: "8px 0 30px rgba(15,23,42,.08)",

    overflow: "hidden",
  }}
>
    {/* Logo */}

<div
  style={{
    padding: "24px",
    borderBottom: `1px solid ${C.border}`,
  }}
>
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 14,
    }}
  >
    <div
  style={{
    width: 48,
    height: 48,
    borderRadius: 16,
    overflow: "hidden",
    border: "2px solid rgba(255,255,255,.15)",
    boxShadow: "0 12px 24px rgba(37,99,235,.35)",
    flexShrink: 0,
  }}
>
  <img
    src={mozambiqueFlag}
    alt="Mozambique Flag"
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
    }}
  />
</div>

    <div>
      <div
        style={{
          fontSize: 22,

          fontWeight: 700,

          color: "#fff",

          letterSpacing: ".03em",
        }}
      >
        IIQMCS
      </div>

      <div
        style={{
          marginTop: 3,

          fontSize: 11,

          color: "#94A3B8",

          letterSpacing: ".08em",

          textTransform: "uppercase",
        }}
      >
        Import Quota Authority
      </div>
    </div>
  </div>

  <div
    style={{
      marginTop: 18,

      padding: "12px 14px",

      background: "rgba(255,255,255,.05)",

      borderRadius: 14,

      border: "1px solid rgba(255,255,255,.08)",

      color: "#CBD5E1",

      fontSize: 12,

      lineHeight: 1.6,
    }}
  >
    Integrated Import Quota Management &
    Control System
  </div>
</div>

      {/* Nav */}
      <div style={{ flex:1, overflowY:"auto", padding:"10px 0", scrollbarWidth:"none" }}>
        {NAV.map((grp, gi) => (
          <div key={gi}>
            {grp.section && (
              <button onClick={() => setOpen(o => ({ ...o, [grp.section!]:!o[grp.section!] }))}
                style={{ width:"100%", display:"flex", alignItems:"center", justifyContent:"space-between",
                  padding:"7px 18px 3px", background:"none", border:"none", cursor:"pointer" }}>
                <span style={{ color:C.gold, fontSize:9, fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase" }}>{grp.section}</span>
                {open[grp.section] ? <ChevronDown size={11} style={{ color:C.goldDim }}/> : <ChevronRight size={11} style={{ color:C.goldDim }}/>}
              </button>
            )}
            {(!grp.section || open[grp.section!]) && grp.items.map(item => {
              const on = active === item.id;
              const Icon = item.icon;
              return (
                <button key={item.id} onClick={() => setActive(item.id)}
                  style={{
                    width:"100%", display:"flex", alignItems:"center", gap:9, padding:"7px 18px",
                    background: on ? C.goldA10 : "transparent",
                    border:"none", borderLeft: on ? `2px solid ${C.gold}` : "2px solid transparent",
                    cursor:"pointer", transition:"background 0.13s",
                  }}
                  onMouseEnter={e=>{ if(!on)(e.currentTarget as HTMLElement).style.background="rgba(212,175,55,0.05)"; }}
                  onMouseLeave={e=>{ if(!on)(e.currentTarget as HTMLElement).style.background="transparent"; }}
                >
                  <Icon size={13} style={{ color:on?C.gold:C.muted, flexShrink:0 }}/>
                  <span style={{ color:on?C.gold:C.muted, fontSize:12, fontWeight:on?600:400 }}>{item.label}</span>
                </button>
              );
            })}
            {grp.section && <div style={{ height:6 }}/>}
          </div>
        ))}
      </div>

      {/* User strip */}
      <div style={{ borderTop:`1px solid ${C.border}`, padding:"12px 16px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:9 }}>
          <div style={{
            width:32, height:32, borderRadius:"50%",
            background:`linear-gradient(135deg,${C.gold},${C.goldDim})`,
            display:"flex", alignItems:"center", justifyContent:"center",
            color:"#121212", fontSize:12, fontWeight:700,
          }}>AM</div>
          <div style={{ flex:1, overflow:"hidden" }}>
            <div style={{ color:C.text, fontSize:12, fontWeight:600, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>Ahmad Al-Mansoori</div>
            <div style={{ color:C.muted, fontSize:10 }}>Trade Regulator</div>
          </div>
          <LogOut size={13} style={{ color:C.muted, cursor:"pointer" }}/>
        </div>
      </div>
    </div>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────
const PAGE_META: Record<string,{title:string;sub:string}> = {
  dashboard:           { title:"Executive Dashboard",        sub:"Integrated Import Quota Management & Control System" },
  "national-quota":    { title:"National Quota Management",  sub:"Manage and monitor national import quotas by product" },
  "quota-allocation":  { title:"Company Quota Allocation",   sub:"Allocate national quota to registered import companies" },
  "import-transactions":{ title:"Import Registration",       sub:"Register and track new import transactions" },
  reports:             { title:"Reports & Analytics",        sub:"Comprehensive import quota reports and insights" },
  "company-reports":   { title:"Company Reports",            sub:"Import activity by company" },
  "country-reports":   { title:"Country Reports",            sub:"Import activity by country of origin" },
  "supplier-reports":  { title:"Supplier Reports",           sub:"Import activity by supplier" },
  "currency-reports":  { title:"Currency Reports",           sub:"Import value by transaction currency" },
  "import-value-reports":{ title:"Import Value Reports",     sub:"Total import value analysis" },
  users:               { title:"Users & Role Management",    sub:"Manage system users and access permissions" },
  roles:               { title:"Roles & Permissions",        sub:"Configure system roles and access control" },
  "company-dashboard": { title:"Company Dashboard",          sub:"Import quota and transaction overview" },
  audit:               { title:"Audit & Logs",               sub:"System audit trail and activity logs" },
  notifications:       { title:"Notifications",              sub:"System notifications and alerts" },
  settings:            { title:"System Settings",            sub:"Configure system parameters and preferences" },
};

function Header({ active }: { active:string }) {
  const m = PAGE_META[active] ?? { title:"IIQMCS", sub:"Integrated Import Quota Management System" };
  const [q, setQ] = useState("");
  return (
    <div style={{
      height:72,
background:"#FFFFFF",
borderBottom:`1px solid ${C.border}`,
boxShadow:"0 1px 3px rgba(15,23,42,.05)",
      display:"flex", alignItems:"center", padding:"0 22px", gap:14, flexShrink:0,
    }}>
      <div style={{ flex:1 }}>
  <div
    style={{
      fontSize:12,
      color:"#94A3B8",
      fontWeight:500,
      marginBottom:4,
    }}
  >
    Dashboard / {m.title}
  </div>

  <div
    style={{
      color:C.text,
      fontSize:24,
      fontWeight:700,
      lineHeight:1.2,
    }}
  >
    {m.title}
  </div>

  <div
    style={{
      color:C.muted,
      fontSize:13,
      marginTop:2,
    }}
  >
    {m.sub}
  </div>
</div>

      {/* Search */}
       <div
  style={{
    display:"flex",
    alignItems:"center",
    gap:10,
    background:"#FFFFFF",
    border:"1px solid #E2E8F0",
    borderRadius:12,
    padding:"10px 16px",
    width:320,
    boxShadow:"0 2px 8px rgba(15,23,42,0.06)",
  }}
>
  <Search
    size={18}
    style={{ color:"#94A3B8" }}
  />

  <input
    value={q}
    onChange={e=>setQ(e.target.value)}
    placeholder="Search quotas, licenses, companies..."
    style={{
      background:"transparent",
      border:"none",
      outline:"none",
      color:"#1E293B",
      fontSize:14,
      width:"100%",
    }}
  />
</div>
      {/* Icons */}
      {[Bell, Mail].map((Icon,i) => (
        <div key={i} style={{ position:"relative" }}>
          <button
  style={{
    width:42,
    height:42,
    borderRadius:12,
    background:"#FFFFFF",
    border:"1px solid #E2E8F0",
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
    cursor:"pointer",
    transition:"all .25s ease",
    boxShadow:"0 2px 8px rgba(15,23,42,.06)",

          }}>
            <Icon size={18} style={{ color:"#475569" }} />
          </button>
          {i===0 && <div style={{
            position:"absolute", top:7, right:7, width:10, height:10,
            borderRadius:"50%",background:"#EF4444",
border:"2px solid white",
          }}/>}
        </div>
      ))}

      {/* User chip */}
<div
  style={{
    display:"flex",
    alignItems:"center",
    gap:12,
    background:"#FFFFFF",
    border:"1px solid #E2E8F0",
    borderRadius:14,
    padding:"8px 14px",
    cursor:"pointer",
    boxShadow:"0 2px 10px rgba(15,23,42,.06)",
    transition:"all .25s ease",
  }}
>
        <div
  style={{
    width:40,
    height:40,
    borderRadius:"50%",
    background:"linear-gradient(135deg,#3B82F6,#2563EB)",
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
    color:"#FFFFFF",
    fontSize:14,
    fontWeight:700,
  }}
>
  AM
</div>
        <div>
          <div style={{ color:"#0F172A",
fontSize:14,
fontWeight:700, lineHeight:1.2 }}>Ahmad Al-Mansoori</div>
          <span
  style={{
    background:"#DBEAFE",
    color:"#2563EB",
    padding:"2px 8px",
    borderRadius:999,
    fontSize:10,
    fontWeight:700,
    letterSpacing:".05em",
  }}
>
  TRADE REGULATOR
</span>
        </div>
        <ChevronDown size={16} style={{ color:"#64748B" }} />
      </div>
    </div>
  );
}

// ─── KPI Card ─────────────────────────────────────────────────────────────────
function KPICard({
  title,
  value,
  sub,
  icon: Icon,
  color = "#2563EB",
  trend,
}: {
  title: string;
  value: string;
  sub: string;
  icon: any;
  color?: string;
  trend?: string;
}) {
  const trendPos = trend && (trend.startsWith("+") || trend === "Active");
  const trendNeg = trend && trend.startsWith("-");

  return (
    <div
      style={{
        background: "#FFFFFF",
        border: "1px solid #E2E8F0",
        borderRadius: 18,
        padding: "22px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: 150,
        boxShadow: "0 4px 20px rgba(15,23,42,.06)",
        transition: "all .25s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow =
          "0 12px 30px rgba(15,23,42,.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 4px 20px rgba(15,23,42,.06)";
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <div
            style={{
              color: "#64748B",
              fontSize: 12,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: ".08em",
            }}
          >
            {title}
          </div>

          <div
            style={{
              marginTop: 10,
              fontSize: 34,
              fontWeight: 700,
              color: "#0F172A",
              lineHeight: 1,
            }}
          >
            {value}
          </div>
        </div>

        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: `${color}18`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={24} style={{ color }} />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 18,
        }}
      >
        <span
          style={{
            color: "#64748B",
            fontSize: 13,
          }}
        >
          {sub}
        </span>

        {trend && (
          <span
            style={{
              background: trendPos
                ? "#DCFCE7"
                : trendNeg
                ? "#FEE2E2"
                : "#E0F2FE",
              color: trendPos
                ? "#16A34A"
                : trendNeg
                ? "#DC2626"
                : "#0284C7",
              padding: "5px 10px",
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            {trend}
          </span>
        )}
      </div>
    </div>
  );
}
// ─── Dashboard ────────────────────────────────────────────────────────────────
function DashboardView() {
  const kpis = [
  {
    title: "National Quota",
    value: "480,000",
    sub: "Metric Tons — FY 2024",
    icon: Layers,
    color: "#2563EB",
    trend: "Active",
  },

  {
    title: "Allocated Quota",
    value: "342,000",
    sub: "71.3% of National Quota",
    icon: BarChart3,
    color: "#0EA5E9",
    trend: "+8.2%",
  },

  {
    title: "Imported Quantity",
    value: "198,450",
    sub: "Cumulative YTD",
    icon: Truck,
    color: "#22C55E",
    trend: "+12.4%",
  },

  {
    title: "Remaining Quota",
    value: "281,550",
    sub: "Available for allocation",
    icon: TrendingUp,
    color: "#8B5CF6",
  },

  {
    title: "Quota Utilization",
    value: "41.3%",
    sub: "Of national quota consumed",
    icon: BarChart3,
    color: "#F59E0B",
    trend: "+3.1%",
  },

  {
    title: "Active Companies",
    value: "47",
    sub: "Licensed importers",
    icon: Building2,
    color: "#14B8A6",
  },

  {
    title: "Pending Approvals",
    value: "12",
    sub: "Awaiting review",
    icon: Clock,
    color: "#EF4444",
    trend: "Urgent",
  },

  {
    title: "Total Import Value",
    value: "$2.84B",
    sub: "USD equivalent YTD",
    icon: DollarSign,
    color: "#06B6D4",
    trend: "+18.7%",
  },
];
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
      {/* KPIs */}
      <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(280px,1fr))",
    gap: 20,
    marginBottom: 10,
  }}
>
        {kpis.map((k,i) => <KPICard key={i} {...k}/>)}
      </div>

      {/* Monthly Import Trend */}
<Box
  style={{
    borderRadius: 18,
    overflow: "hidden",
  }}
>
  <BoxHead title="Monthly Import Trend vs Quota Allocation" />

  <div style={{ padding: "24px" }}>
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={monthlyTrend}>
        <defs>
          <linearGradient id="importsGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#2563EB" stopOpacity={0.02} />
          </linearGradient>

          <linearGradient id="quotaGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14B8A6" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#14B8A6" stopOpacity={0.02} />
          </linearGradient>
        </defs>

        <CartesianGrid
          stroke="#E2E8F0"
          strokeDasharray="4 4"
          vertical={false}
        />

        <XAxis
          dataKey="month"
          axisLine={false}
          tickLine={false}
          tick={{
            fill: "#64748B",
            fontSize: 12,
          }}
        />

        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{
            fill: "#64748B",
            fontSize: 12,
          }}
          tickFormatter={(v) => `${v / 1000}K`}
        />

        <Tooltip content={<Tip />} />

        <Legend
          verticalAlign="top"
          align="right"
          iconType="circle"
          wrapperStyle={{
            fontSize: 12,
            paddingBottom: 15,
          }}
        />

        <Area
          type="monotone"
          dataKey="Imports"
          stroke="#2563EB"
          strokeWidth={3}
          fill="url(#importsGradient)"
          dot={{
            r: 4,
            fill: "#2563EB",
          }}
          activeDot={{
            r: 7,
          }}
        />

        <Area
          type="monotone"
          dataKey="Quota"
          stroke="#14B8A6"
          strokeWidth={2}
          strokeDasharray="6 6"
          fill="url(#quotaGradient)"
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
</Box>
      {/* Three charts */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>
        {/* By Product */}
<Box
  style={{
    borderRadius: 18,
    overflow: "hidden",
  }}
>
  <BoxHead title="Top Imported Products" />

  <div style={{ padding: "22px" }}>
    <ResponsiveContainer width="100%" height={280}>
      <BarChart
        data={productData}
        layout="vertical"
        barCategoryGap={18}
      >
        <CartesianGrid
          stroke="#E2E8F0"
          horizontal={false}
          strokeDasharray="4 4"
        />

        <XAxis
          type="number"
          axisLine={false}
          tickLine={false}
          tick={{
            fill: "#64748B",
            fontSize: 12,
          }}
          tickFormatter={(v) => `${v / 1000}K`}
        />

        <YAxis
          type="category"
          dataKey="product"
          axisLine={false}
          tickLine={false}
          width={90}
          tick={{
            fill: "#0F172A",
            fontSize: 12,
            fontWeight: 600,
          }}
        />

        <Tooltip content={<Tip />} />

        <Legend
          verticalAlign="top"
          align="right"
          iconType="circle"
          wrapperStyle={{
            fontSize: 12,
            paddingBottom: 10,
          }}
        />

        <Bar
          dataKey="Imported"
          fill="#2563EB"
          radius={[8, 8, 8, 8]}
          maxBarSize={18}
        />

        <Bar
          dataKey="Remaining"
          fill="#CBD5E1"
          radius={[8, 8, 8, 8]}
          maxBarSize={18}
        />
      </BarChart>
    </ResponsiveContainer>
  </div>
</Box>

        <Box
  style={{
    borderRadius:18,
    overflow:"hidden",
  }}
>
  <BoxHead title="Imports by Country" />

  <div
    style={{
      padding:"24px",
      display:"flex",
      alignItems:"center",
      gap:28,
    }}
  >
    <ResponsiveContainer width="52%" height={240}>
      <PieChart>
        <Pie
          data={countryPie}
          innerRadius={58}
          outerRadius={86}
          paddingAngle={3}
          dataKey="value"
        >
          {countryPie.map((_, i) => (
            <Cell key={i} fill={PIE_COLORS[i]} />
          ))}
        </Pie>

        <Tooltip content={<Tip />} />
      </PieChart>
    </ResponsiveContainer>

    <div
      style={{
        flex:1,
        display:"flex",
        flexDirection:"column",
        gap:12,
      }}
    >
      {countryPie.map((d,i)=>(
        <div
          key={i}
          style={{
            display:"flex",
            alignItems:"center",
            justifyContent:"space-between",
          }}
        >
          <div
            style={{
              display:"flex",
              alignItems:"center",
              gap:10,
            }}
          >
            <div
              style={{
                width:10,
                height:10,
                borderRadius:"50%",
                background:PIE_COLORS[i],
              }}
            />

            <span
              style={{
                color:"#334155",
                fontSize:13,
                fontWeight:600,
              }}
            >
              {d.name}
            </span>
          </div>

          <span
            style={{
              color:"#0F172A",
              fontWeight:700,
              fontSize:13,
            }}
          >
            {(d.value/1000).toFixed(0)}K
          </span>
        </div>
      ))}
    </div>
  </div>
</Box>

        {/* Quota Utilization bars */}
        <Box
  style={{
    borderRadius: 18,
    overflow: "hidden",
  }}
>
  <BoxHead title="Quota Utilization by Product" />

  <div
    style={{
      padding: "24px",
      display: "flex",
      flexDirection: "column",
      gap: 18,
    }}
  >
    {quotaUtil.map((d, i) => {
      const barColor =
        d.util >= 80
          ? "#EF4444"
          : d.util >= 70
          ? "#F59E0B"
          : "#2563EB";

      return (
        <div key={i}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span
              style={{
                color: "#0F172A",
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {d.product}
            </span>

            <span
              style={{
                color: barColor,
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              {d.util}%
            </span>
          </div>

          <div
            style={{
              height: 10,
              background: "#E2E8F0",
              borderRadius: 999,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${d.util}%`,
                height: "100%",
                background: barColor,
                borderRadius: 999,
                transition: "width .35s ease",
              }}
            />
          </div>
        </div>
      );
    })}
  </div>
</Box>
      </div>

      {/* Transactions table */}
      <Box
  style={{
    borderRadius: 18,
    overflow: "hidden",
  }}
>
  <BoxHead
    title="Recent Import Transactions"
    action={<Btn sm>View All</Btn>}
  />

  <div
    style={{
      overflowX: "auto",
    }}
  >
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
      }}
    >
      <thead
        style={{
          background: "#F8FAFC",
        }}
      >
        <tr>
          {[
            "Import License",
            "Company",
            "Product",
            "Quantity",
            "Country",
            "Supplier",
            "Status",
            "Remaining Quota",
          ].map((h) => (
            <th
              key={h}
              style={{
                padding: "16px 20px",
                textAlign: "left",
                fontSize: 12,
                fontWeight: 700,
                color: "#64748B",
                textTransform: "uppercase",
                letterSpacing: ".05em",
                borderBottom: "1px solid #E2E8F0",
                whiteSpace: "nowrap",
              }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {transactions.map((t, i) => (
          <tr
            key={i}
            style={{
              transition: "all .2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#F8FAFC";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            <td
              style={{
                padding: "16px 20px",
                color: "#2563EB",
                fontWeight: 700,
                fontSize: 13,
                whiteSpace: "nowrap",
              }}
            >
              {t.license}
            </td>

            <td
              style={{
                padding: "16px 20px",
                color: "#0F172A",
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              {t.company}
            </td>

            <td
              style={{
                padding: "16px 20px",
                color: "#475569",
              }}
            >
              {t.product}
            </td>

            <td
              style={{
                padding: "16px 20px",
                color: "#0F172A",
                fontWeight: 600,
              }}
            >
              {t.quantity}
            </td>

            <td
              style={{
                padding: "16px 20px",
                color: "#475569",
              }}
            >
              {t.country}
            </td>

            <td
              style={{
                padding: "16px 20px",
                color: "#475569",
                whiteSpace: "nowrap",
              }}
            >
              {t.supplier}
            </td>

            <td
              style={{
                padding: "16px 20px",
              }}
            >
              <StatusBadge status={t.status} />
            </td>

            <td
              style={{
                padding: "16px 20px",
                color: "#2563EB",
                fontWeight: 700,
              }}
            >
              {t.remaining}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</Box>
    </div>
  );
}

// ─── Right Panel ──────────────────────────────────────────────────────────────
function RightPanel({ setActive }: { setActive:(p:string)=>void }) {
  const alerts = [
    { t:"warn",  msg:"6 import licenses expiring within 30 days" },
    { t:"error", msg:"Petroleum quota at 83% utilization — critical" },
    { t:"info",  msg:"12 pending approvals require immediate action" },
    { t:"warn",  msg:"Fertilizer quota expires 30 Jun 2024" },
  ];
  const alertC = { warn:C.yellow, error:C.red, info:C.blue };

  return (
  <div
    style={{
      width: 252,
      minWidth: 252,
      borderLeft: "1px solid #E2E8F0",
      display: "flex",
      flexDirection: "column",
      overflowY: "auto",
      background: "#FFFFFF",
    }}
  >
      
      {/* Alerts */}
      <div style={{ padding:"14px" }}>
        <div style={{ color:C.gold, fontSize:9, fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:12 }}>System Alerts</div>
        {alerts.map((a,i)=>{
          const col = alertC[a.t as keyof typeof alertC];
          return (
            <div key={i} style={{
              background:`${col}10`, border:`1px solid ${col}28`, borderRadius:8,
              padding:"9px 11px", marginBottom:8, display:"flex", gap:7, alignItems:"flex-start",
            }}>
              <AlertTriangle size={11} style={{ color:col, flexShrink:0, marginTop:1 }}/>
              <span style={{ color:C.muted, fontSize:10.5, lineHeight:1.4 }}>{a.msg}</span>
            </div>
          );
        })}
      </div>

      {/* Today summary */}
      <div style={{ padding:"0 14px 16px" }}>
        <div style={{ color:C.gold, fontSize:9, fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:10 }}>Today at a Glance</div>
        {[
          { label:"Imports Registered", value:"8"    },
          { label:"Approvals Issued",   value:"5"    },
          { label:"Value Processed",    value:"$48.2M"},
          { label:"New Companies",      value:"2"    },
        ].map((s,i)=>(
          <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:i<3?`1px solid ${C.border}30`:"none" }}>
            <span style={{ color:C.muted, fontSize:10.5 }}>{s.label}</span>
            <span style={{ color:C.gold, fontSize:13, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── National Quota ───────────────────────────────────────────────────────────
function NationalQuotaView() {
  const [q, setQ] = useState("");
  const rows = nationalQuotas.filter(r => r.product.toLowerCase().includes(q.toLowerCase()));
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
      {/* Toolbar */}
<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
    gap: 16,
    flexWrap: "wrap",
  }}
>
  <div>
    <div
      style={{
        fontSize: 13,
        color: "#94A3B8",
        marginBottom: 4,
      }}
    >
      Quota Management / National Quota
    </div>

    <h2
      style={{
        margin: 0,
        color: "#0F172A",
        fontSize: 28,
        fontWeight: 700,
      }}
    >
      National Quota Management
    </h2>

    <div
      style={{
        color: "#64748B",
        marginTop: 4,
        fontSize: 14,
      }}
    >
      Manage yearly national import quotas for all products.
    </div>
  </div>

  <div
    style={{
      display: "flex",
      gap: 10,
      alignItems: "center",
      flexWrap: "wrap",
    }}
  >
    <Btn gold>
      <Plus size={14} />
      Create Quota
    </Btn>

    <Btn>
      <Download size={14} />
      Excel
    </Btn>

    <Btn>
      <Download size={14} />
      PDF
    </Btn>

    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        background: "#FFFFFF",
        border: "1px solid #CBD5E1",
        borderRadius: 12,
        padding: "10px 14px",
        width: 280,
      }}
    >
      <Search size={16} color="#64748B" />

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search products..."
        style={{
          width: "100%",
          border: "none",
          outline: "none",
          background: "transparent",
          color: "#0F172A",
          fontSize: 14,
        }}
      />
    </div>
  </div>
</div>

      <Box
  style={{
    borderRadius: 18,
    overflow: "hidden",
  }}
>
  <BoxHead title="National Quota Records" />

  <div style={{ overflowX: "auto" }}>
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
      }}
    >
      <thead
        style={{
          background: "#F8FAFC",
        }}
      >
        <tr>
          {[
            "Product",
            "National Quota",
            "Allocated",
            "Imported",
            "Remaining",
            "Validity",
            "Status",
            "Actions",
          ].map((h) => (
            <th
              key={h}
              style={{
                padding: "18px 22px",
                textAlign: "left",
                fontSize: 12,
                color: "#475569",
                fontWeight: 700,
                borderBottom: "1px solid #E2E8F0",
                whiteSpace: "nowrap",
              }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
            <tbody>
              {rows.map((r,i)=>(
                <tr key={i} style={{ borderBottom:`1px solid ${C.border}20` }}
                  onMouseEnter={e=>(e.currentTarget as HTMLElement).style.background=C.row}
                  onMouseLeave={e=>(e.currentTarget as HTMLElement).style.background="transparent"}
                >
                  <td style={{ padding:"12px 16px" }}>
                    <span style={{ color:C.text, fontSize:13, fontWeight:600 }}>{r.product}</span>
                  </td>
                  <td style={{ padding:"12px 16px", color:C.text, fontSize:12, fontFamily:"'JetBrains Mono',monospace" }}>{r.quota.toLocaleString()}</td>
                  <td style={{ padding:"12px 16px" }}>
                    <div style={{ color:C.text, fontSize:12, fontFamily:"'JetBrains Mono',monospace", marginBottom:4 }}>{r.allocated.toLocaleString()}</div>
                    <div style={{ height:3, background:C.border, borderRadius:2, width:60 }}>
                      <div style={{ height:"100%", borderRadius:2, background:C.gold, width:`${(r.allocated/r.quota)*100}%` }}/>
                    </div>
                  </td>
                  <td style={{ padding:"12px 16px", color:C.text, fontSize:12, fontFamily:"'JetBrains Mono',monospace" }}>{r.imported.toLocaleString()}</td>
                  <td style={{ padding:"12px 16px" }}>
                    <span style={{ color:r.remaining<15000?C.red:C.green, fontSize:12, fontFamily:"'JetBrains Mono',monospace", fontWeight:600 }}>{r.remaining.toLocaleString()}</span>
                  </td>
                  <td style={{ padding:"12px 16px", color:C.muted, fontSize:12, whiteSpace:"nowrap" }}>{r.validity}</td>
                  <td style={{ padding:"12px 16px" }}><StatusBadge status={r.status}/></td>
                  <td style={{ padding:"12px 16px" }}>
                    <div style={{ display:"flex", gap:6 }}>
                      <button style={{ background:C.goldA10, border:`1px solid ${C.border}`, color:C.gold, padding:"4px 9px", borderRadius:6, cursor:"pointer", fontSize:11, fontWeight:600 }}>Edit</button>
                      <button style={{ background:C.redA, border:`1px solid ${C.red}28`, color:C.red, padding:"4px 9px", borderRadius:6, cursor:"pointer", fontSize:11, fontWeight:600 }}>Revoke</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination strip */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 18px", borderTop:`1px solid ${C.border}` }}>
          <span style={{ color:C.muted, fontSize:11 }}>Showing {rows.length} of {nationalQuotas.length} records</span>
          <div style={{ display:"flex", gap:6 }}>
            {["1","2","3"].map(p=>(
              <button key={p} style={{
                width:28, height:28, borderRadius:6, cursor:"pointer",
                background: p==="1" ? C.gold : C.card,
                color: p==="1" ? "#121212" : C.muted,
                border: p==="1" ? "none" : `1px solid ${C.border}`,
                fontSize:12, fontWeight:600,
              }}>{p}</button>
            ))}
          </div>
        </div>
      </Box>
    </div>
  );
}

// ─── Quota Allocation ─────────────────────────────────────────────────────────
function QuotaAllocationView() {
  const PRODUCTS = ["Steel","Wheat","Palm Oil","Petroleum","Rice","Fertilizer","Machinery"];
  const COMPANIES = ["Al-Rashid Trading Co.","Gulf Import Group","National Trade Corp.","Eastern Commercial Ltd.","Al-Noor Enterprises"];
  const QMAP: Record<string,{quota:number;remaining:number}> = {
    Steel:{quota:120000,remaining:51800}, Wheat:{quota:80000,remaining:31900},
    "Palm Oil":{quota:50000,remaining:20600}, Petroleum:{quota:150000,remaining:51800},
    Rice:{quota:40000,remaining:17600}, Fertilizer:{quota:25000,remaining:10900},
    Machinery:{quota:55000,remaining:22200},
  };

  const [form, setForm] = useState({ product:"", company:"", qty:"", notes:"" });
  const sq = form.product ? QMAP[form.product] : null;
  const qty = parseInt(form.qty)||0;
  const afterAlloc = sq ? sq.remaining - qty : null;

  return (
    <div style={{ display:"flex", gap:20 }}>
      <div style={{ flex:1, display:"flex", flexDirection:"column", gap:16 }}>
        {/* Progress Steps */}
<Box
  style={{
    padding: "20px 24px",
    borderRadius: 18,
    background: "#FFFFFF",
    boxShadow: "0 2px 10px rgba(15,23,42,.06)",
  }}
>
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    }}
  >
    {[
      "Product",
      "National Quota",
      "Company",
      "Quantity",
      "Complete",
    ].map((step, i, arr) => (
      <div
  key={i}
  style={{
    display: "flex",
    alignItems: "center",
    flex: i < arr.length - 1 ? 1 : 0,
  }}
>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            minWidth: 80,
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: i === 0 ? "#2563EB" : "#E2E8F0",
              color: i === 0 ? "#FFFFFF" : "#64748B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            {i + 1}
          </div>

          <span
            style={{
              fontSize: 12,
              color: "#64748B",
              fontWeight: 600,
            }}
          >
            {step}
          </span>
        </div>

        {i < arr.length - 1 && (
          <div
            style={{
              flex: 1,
              height: 3,
              background: "#E2E8F0",
              borderRadius: 999,
              margin: "0 10px",
            }}
          />
        )}
      </div>
    ))}
  </div>
</Box>

        <Box style={{ padding:24 }}>
          <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
            {/* Product Selection */}
<div
  style={{
    display: "grid",
    gridTemplateColumns: "1.2fr .8fr",
    gap: 20,
    alignItems: "start",
  }}
>
  <div>
    <label
      style={{
        display: "block",
        fontSize: 13,
        fontWeight: 600,
        color: "#334155",
        marginBottom: 8,
      }}
    >
      Select Product
    </label>

    <select
      value={form.product}
      onChange={(e) =>
        setForm((f) => ({
          ...f,
          product: e.target.value,
          qty: "",
        }))
      }
      style={{
        width: "100%",
        height: 46,
        borderRadius: 10,
        border: "1px solid #CBD5E1",
        background: "#FFFFFF",
        padding: "0 14px",
        fontSize: 14,
        color: "#0F172A",
        outline: "none",
        cursor: "pointer",
      }}
    >
      <option value="">Select Product</option>
      {PRODUCTS.map((p) => (
        <option key={p}>{p}</option>
      ))}
    </select>
  </div>

  {sq && (
    <div
      style={{
        border: "1px solid #E2E8F0",
        borderRadius: 12,
        background: "#F8FAFC",
        padding: 18,
      }}
    >
      <div
        style={{
          fontSize: 12,
          color: "#64748B",
          marginBottom: 14,
          fontWeight: 600,
        }}
      >
        National Quota Summary
      </div>

      {[
        {
          label: "National Quota",
          value: `${sq.quota.toLocaleString()} MT`,
          color: "#2563EB",
        },
        {
          label: "Allocated",
          value: `${(sq.quota - sq.remaining).toLocaleString()} MT`,
          color: "#F59E0B",
        },
        {
          label: "Remaining",
          value: `${sq.remaining.toLocaleString()} MT`,
          color: "#10B981",
        },
      ].map((item, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "8px 0",
            borderBottom:
              i !== 2 ? "1px solid #E2E8F0" : "none",
          }}
        >
          <span
            style={{
              color: "#64748B",
              fontSize: 13,
            }}
          >
            {item.label}
          </span>

          <span
            style={{
              color: item.color,
              fontWeight: 700,
              fontSize: 13,
            }}
          >
            {item.value}
          </span>
        </div>
      ))}
    </div>
  )}
</div>

            {/* Company */}
<div>
  <label style={lbl}>Select Company</label>

  <select
    value={form.company}
    onChange={(e) =>
      setForm((f) => ({
        ...f,
        company: e.target.value,
      }))
    }
    style={{
      ...inp,
      cursor: "pointer",
      background: "#FFFFFF",
      border: "1px solid #CBD5E1",
      borderRadius: 12,
      color: "#0F172A",
      fontSize: 14,
      padding: "12px 16px",
    }}
  >
    <option value="">Choose Company</option>

    {COMPANIES.map((c) => (
      <option key={c}>{c}</option>
    ))}
  </select>
</div>

            {/* Quantity */}
<div>
  <label style={lbl}>Allocated Quantity (Metric Tons)</label>

  <input
    type="number"
    value={form.qty}
    onChange={(e) =>
      setForm((f) => ({
        ...f,
        qty: e.target.value,
      }))
    }
    placeholder="Enter quantity..."
    style={{
      ...inp,
      background: "#FFFFFF",
      border: "1px solid #CBD5E1",
      borderRadius: 12,
      color: "#0F172A",
      fontSize: 14,
      padding: "12px 16px",
    }}
  />

  {sq && form.qty && (
    <div style={{ marginTop: 14 }}>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 8,
          fontSize: 12,
        }}
      >
        <span style={{ color: "#64748B" }}>
          Allocation Progress
        </span>

        <span
          style={{
            color: "#2563EB",
            fontWeight: 700,
          }}
        >
          {((qty / sq.remaining) * 100).toFixed(1)}%
        </span>
      </div>

      <div
        style={{
          height: 8,
          background: "#E2E8F0",
          borderRadius: 999,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${Math.min((qty / sq.remaining) * 100, 100)}%`,
            height: "100%",
            background: "#2563EB",
            borderRadius: 999,
            transition: "0.3s",
          }}
        />
      </div>

      <div
        style={{
          marginTop: 8,
          color: "#64748B",
          fontSize: 12,
        }}
      >
        {qty.toLocaleString()} MT of{" "}
        {sq.remaining.toLocaleString()} MT available
      </div>

    </div>
  )}
</div>

            {/* Notes */}
<div>
  <label style={lbl}>Notes / Remarks</label>

  <textarea
    value={form.notes}
    onChange={(e) =>
      setForm((f) => ({
        ...f,
        notes: e.target.value,
      }))
    }
    placeholder="Add any remarks for this allocation..."
    rows={4}
    style={{
      ...inp,
      resize: "vertical",
      background: "#FFFFFF",
      border: "1px solid #CBD5E1",
      borderRadius: 12,
      color: "#0F172A",
      fontSize: 14,
      padding: "14px 16px",
    }}
  />
</div>

{/* Allocation Status */}
{afterAlloc !== null && form.qty && (
  <div
    style={{
      background: afterAlloc < 0 ? "#FEF2F2" : "#EFF6FF",
      border: `1px solid ${afterAlloc < 0 ? "#FCA5A5" : "#BFDBFE"}`,
      borderRadius: 14,
      padding: "18px",
      display: "flex",
      alignItems: "center",
      gap: 14,
    }}
  >
    {afterAlloc < 0 ? (
      <XCircle size={22} style={{ color: "#DC2626" }} />
    ) : (
      <CheckCircle size={22} style={{ color: "#2563EB" }} />
    )}

    <div>
      <div
        style={{
          fontWeight: 700,
          fontSize: 14,
          color: afterAlloc < 0 ? "#DC2626" : "#2563EB",
          marginBottom: 4,
        }}
      >
        {afterAlloc < 0
          ? "Allocation exceeds available quota"
          : "Allocation is valid"}
      </div>

      <div
        style={{
          color: "#64748B",
          fontSize: 13,
        }}
      >
        {afterAlloc < 0
          ? `${Math.abs(afterAlloc).toLocaleString()} MT exceeds available quota`
          : `${afterAlloc.toLocaleString()} MT will remain after allocation`}
      </div>
    </div>
  </div>
)}

{/* Buttons */}
<div
  style={{
    display: "flex",
    justifyContent: "flex-end",
    gap: 12,
    paddingTop: 8,
  }}
>
  <button
    style={{
      padding: "12px 22px",
      borderRadius: 12,
      border: "1px solid #CBD5E1",
      background: "#FFFFFF",
      color: "#475569",
      fontWeight: 600,
      cursor: "pointer",
    }}
  >
    Cancel
  </button>

  <button
    style={{
      padding: "12px 24px",
      borderRadius: 12,
      border: "none",
      background: "#2563EB",
      color: "#FFFFFF",
      fontWeight: 700,
      cursor: "pointer",
      boxShadow: "0 8px 20px rgba(37,99,235,.25)",
    }}
  >
    Save Allocation
  </button>
</div>

</div>
</Box>
</div>

{/* Right Summary */}
<div
  style={{
    width: 320,
    display: "flex",
    flexDirection: "column",
    gap: 18,
  }}
>

<Box
  style={{
    borderRadius: 18,
    overflow: "hidden",
  }}
>

<BoxHead title="Allocation Summary" />

<div style={{ padding: 22 }}>

  {[
    { l: "Product", v: form.product || "—" },
    { l: "Company", v: form.company || "—" },
    { l: "Quantity", v: form.qty ? `${qty.toLocaleString()} MT` : "—" },
    {
      l: "Available",
      v: sq ? `${sq.remaining.toLocaleString()} MT` : "—",
    },
    {
      l: "Remaining",
      v:
        afterAlloc !== null && form.qty
          ? `${afterAlloc.toLocaleString()} MT`
          : "—",
    },
  ].map((item, i) => (
    <div
      key={i}
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "12px 0",
        borderBottom:
          i !== 4 ? "1px solid #E2E8F0" : "none",
      }}
    >
      <span
        style={{
          color: "#64748B",
          fontSize: 13,
        }}
      >
        {item.l}
      </span>

      <span
        style={{
          color: "#0F172A",
          fontWeight: 700,
          fontSize: 13,
        }}
      >
        {item.v}
      </span>
    </div>
  ))}

</div>

</Box>

<Box
  style={{
    borderRadius: 18,
    overflow: "hidden",
  }}
>

<BoxHead title="Recent Allocations" />

<div style={{ padding: 20 }}>

  {[
    {
      company: "Gulf Import Group",
      product: "Wheat",
      qty: "8,000 MT",
      date: "Today",
    },
    {
      company: "National Trade Corp.",
      product: "Steel",
      qty: "12,000 MT",
      date: "Yesterday",
    },
    {
      company: "Al-Noor Enterprises",
      product: "Rice",
      qty: "5,000 MT",
      date: "13 Nov",
    },
  ].map((a, i) => (
    <div
      key={i}
      style={{
        padding: "14px 0",
        borderBottom:
          i !== 2 ? "1px solid #E2E8F0" : "none",
      }}
    >
      <div
        style={{
          color: "#0F172A",
          fontWeight: 700,
          fontSize: 13,
        }}
      >
        {a.company}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 6,
        }}
      >
        <span
          style={{
            color: "#64748B",
            fontSize: 12,
          }}
        >
          {a.product} • {a.qty}
        </span>

        <span
          style={{
            color: "#94A3B8",
            fontSize: 12,
          }}
        >
          {a.date}
        </span>
      </div>
    </div>
  ))}

</div>

</Box>

</div>
</div>
);
}

// ─── Import Registration Form ─────────────────────────────────────────────────
function ImportFormView() {
  const [step, setStep] = useState(0);
  const [files, setFiles] = useState<string[]>([]);
  const STEPS = ["Import Details","Shipment Info","Documents"];

  return (
    <div style={{ maxWidth:820, margin:"0 auto" }}>
      {/* Modern Step Indicator */}
<Box
  style={{
    padding: "22px 28px",
    borderRadius: 18,
    background: "#FFFFFF",
    boxShadow: "0 2px 10px rgba(15,23,42,.06)",
    marginBottom: 24,
  }}
>
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    }}
  >
    {STEPS.map((label, i) => (
  <div
    key={i}
    style={{
      display: "flex",
      alignItems: "center",
      flex: i < STEPS.length - 1 ? 1 : 0,
    }}
  >
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minWidth: 120,
      }}
    >
      <div
        onClick={() => setStep(i)}
        style={{
          width: 42,
          height: 42,
          borderRadius: "50%",
          cursor: "pointer",
          background: i <= step ? "#2563EB" : "#E2E8F0",
          color: i <= step ? "#FFFFFF" : "#64748B",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          fontSize: 15,
          transition: ".25s",
        }}
      >
        {i < step ? "✓" : i + 1}
      </div>

      <span
        style={{
          marginTop: 10,
          fontSize: 13,
          fontWeight: 600,
          color: i === step ? "#2563EB" : "#64748B",
        }}
      >
        {label}
      </span>
    </div>

    {i < STEPS.length - 1 && (
      <div
        style={{
          flex: 1,
          height: 3,
          background: i < step ? "#2563EB" : "#E2E8F0",
          borderRadius: 999,
          margin: "0 18px",
        }}
      />
    )}
  </div>
))}
</div>
</Box>
      <Box style={{ padding:26 }}>
       {step===0 && (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 22,
    }}
  >
    <div style={{ gridColumn: "1 / -1" }}>
      <h3
        style={{
          margin: 0,
          marginBottom: 18,
          fontSize: 20,
          fontWeight: 700,
          color: "#0F172A",
        }}
      >
        Import Details
      </h3>
    </div>

    <div style={{ gridColumn: "1 / -1" }}>
      <label style={lbl}>Import License Number</label>
      <input
        style={{
          ...inp,
          borderRadius: 12,
          padding: "13px 16px",
          border: "1px solid #CBD5E1",
          background: "#FFFFFF",
        }}
        placeholder="e.g. IMP-2024-0900"
      />
    </div>

    <div>
      <label style={lbl}>Product</label>
      <select
        style={{
          ...inp,
          cursor: "pointer",
          borderRadius: 12,
          padding: "13px 16px",
          border: "1px solid #CBD5E1",
          background: "#FFFFFF",
        }}
      >
        <option value="">Select Product</option>
        {[
          "Steel",
          "Wheat",
          "Palm Oil",
          "Petroleum",
          "Rice",
          "Fertilizer",
          "Machinery",
        ].map((p) => (
          <option key={p}>{p}</option>
        ))}
      </select>
    </div>

    <div>
      <label style={lbl}>Company</label>
      <select
        style={{
          ...inp,
          cursor: "pointer",
          borderRadius: 12,
          padding: "13px 16px",
          border: "1px solid #CBD5E1",
          background: "#FFFFFF",
        }}
      >
        <option value="">Select Company</option>
        {[
          "Al-Rashid Trading Co.",
          "Gulf Import Group",
          "National Trade Corp.",
          "Eastern Commercial Ltd.",
        ].map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
    </div>

    <div>
      <label style={lbl}>Quantity (Metric Tons)</label>
      <input
        type="number"
        placeholder="Enter Quantity"
        style={{
          ...inp,
          borderRadius: 12,
          padding: "13px 16px",
          border: "1px solid #CBD5E1",
        }}
      />
    </div>

    <div>
      <label style={lbl}>Commercial Value</label>
      <input
        type="number"
        placeholder="Enter Commercial Value"
        style={{
          ...inp,
          borderRadius: 12,
          padding: "13px 16px",
          border: "1px solid #CBD5E1",
        }}
      />
    </div>

    <div style={{ gridColumn: "1 / -1" }}>
      <label style={lbl}>Transaction Currency</label>
      <select
        style={{
          ...inp,
          cursor: "pointer",
          borderRadius: 12,
          padding: "13px 16px",
          border: "1px solid #CBD5E1",
          background: "#FFFFFF",
        }}
      >
        <option>USD — US Dollar</option>
        <option>EUR — Euro</option>
        <option>GBP — British Pound</option>
        <option>CNY — Chinese Yuan</option>
        <option>AED — UAE Dirham</option>
      </select>
    </div>
  </div>
)}

        {step === 1 && (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 22,
    }}
  >
    <div>
      <label
        style={{
          display: "block",
          marginBottom: 8,
          fontSize: 13,
          fontWeight: 600,
          color: "#334155",
        }}
      >
        Country of Origin
      </label>

      <select
        style={{
          ...inp,
          cursor: "pointer",
          borderRadius: 12,
          height: 48,
          border: "1px solid #CBD5E1",
          background: "#FFFFFF",
        }}
      >
        <option value="">Select Country</option>
        {[
          "China",
          "India",
          "USA",
          "Germany",
          "Brazil",
          "Russia",
          "Japan",
        ].map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
    </div>

    <div>
      <label
        style={{
          display: "block",
          marginBottom: 8,
          fontSize: 13,
          fontWeight: 600,
          color: "#334155",
        }}
      >
        Supplier Name
      </label>

      <input
        style={{
          ...inp,
          borderRadius: 12,
          height: 48,
          border: "1px solid #CBD5E1",
        }}
        placeholder="Baosteel Group Co. Ltd."
      />
    </div>

    <div>
      <label
        style={{
          display: "block",
          marginBottom: 8,
          fontSize: 13,
          fontWeight: 600,
          color: "#334155",
        }}
      >
        Import Date
      </label>

      <input
        type="date"
        style={{
          ...inp,
          borderRadius: 12,
          height: 48,
          border: "1px solid #CBD5E1",
        }}
      />
    </div>

    <div>
      <label
        style={{
          display: "block",
          marginBottom: 8,
          fontSize: 13,
          fontWeight: 600,
          color: "#334155",
        }}
      >
        Invoice Number
      </label>

      <input
        style={{
          ...inp,
          borderRadius: 12,
          height: 48,
          border: "1px solid #CBD5E1",
        }}
        placeholder="INV-2024-88421"
      />
    </div>

    <div>
      <label
        style={{
          display: "block",
          marginBottom: 8,
          fontSize: 13,
          fontWeight: 600,
          color: "#334155",
        }}
      >
        Bill of Lading Number
      </label>

      <input
        style={{
          ...inp,
          borderRadius: 12,
          height: 48,
          border: "1px solid #CBD5E1",
        }}
        placeholder="HLCU-BL-4421882"
      />
    </div>

    <div>
      <label
        style={{
          display: "block",
          marginBottom: 8,
          fontSize: 13,
          fontWeight: 600,
          color: "#334155",
        }}
      >
        Port of Entry
      </label>

      <select
        style={{
          ...inp,
          cursor: "pointer",
          borderRadius: 12,
          height: 48,
          border: "1px solid #CBD5E1",
          background: "#FFFFFF",
        }}
      >
        <option>Jebel Ali Port</option>
        <option>Khalifa Port</option>
        <option>Port of Hamriyah</option>
        <option>Khor Fakkan Port</option>
      </select>
    </div>
  </div>
)}

        {step === 2 && (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: 24,
    }}
  >
    <div>
      <label
        style={{
          display: "block",
          marginBottom: 10,
          fontSize: 13,
          fontWeight: 600,
          color: "#334155",
        }}
      >
        Upload Supporting Documents
      </label>

      <div
        onClick={() =>
          setFiles((f) => [...f, `document_${f.length + 1}.pdf`])
        }
        style={{
          border: "2px dashed #CBD5E1",
          borderRadius: 18,
          padding: "50px 30px",
          background: "#F8FAFC",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          cursor: "pointer",
          transition: ".25s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "#2563EB";
          e.currentTarget.style.background = "#EFF6FF";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "#CBD5E1";
          e.currentTarget.style.background = "#F8FAFC";
        }}
      >
        <Upload size={42} style={{ color: "#2563EB" }} />

        <div
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: "#0F172A",
          }}
        >
          Drag & Drop files here
        </div>

        <div
          style={{
            color: "#64748B",
            fontSize: 13,
          }}
        >
          or click to browse your computer
        </div>

        <div
          style={{
            color: "#94A3B8",
            fontSize: 12,
          }}
        >
          PDF, DOCX, XLSX • Maximum 10 MB
        </div>
      </div>
    </div>

    {files.length > 0 && (
      <div>
        <div
          style={{
            fontSize: 14,
            fontWeight: 700,
            marginBottom: 14,
            color: "#0F172A",
          }}
        >
          Uploaded Files ({files.length})
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {files.map((f, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                background: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: 14,
                padding: "14px 18px",
                boxShadow: "0 2px 8px rgba(15,23,42,.04)",
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: "#EFF6FF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <FileText size={20} style={{ color: "#2563EB" }} />
              </div>

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: 600,
                    color: "#0F172A",
                    fontSize: 14,
                  }}
                >
                  {f}
                </div>

                <div
                  style={{
                    fontSize: 12,
                    color: "#64748B",
                    marginTop: 3,
                  }}
                >
                  Successfully uploaded
                </div>
              </div>

              <Eye
                size={18}
                style={{
                  color: "#2563EB",
                  cursor: "pointer",
                }}
              />

              <X
                size={18}
                style={{
                  color: "#EF4444",
                  cursor: "pointer",
                }}
                onClick={() =>
                  setFiles((fs) =>
                    fs.filter((_, fi) => fi !== i)
                  )
                }
              />
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
)}

        {/* Bottom Navigation */}
<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 32,
    paddingTop: 22,
    borderTop: "1px solid #E2E8F0",
  }}
>
  <button
    onClick={() => setStep((s) => Math.max(0, s - 1))}
    disabled={step === 0}
    style={{
      padding: "12px 24px",
      borderRadius: 12,
      border: "1px solid #CBD5E1",
      background: "#FFFFFF",
      color: "#475569",
      cursor: step === 0 ? "not-allowed" : "pointer",
      opacity: step === 0 ? 0.5 : 1,
      fontWeight: 600,
      fontSize: 14,
      transition: ".25s",
    }}
  >
    ← Previous
  </button>

  <div
    style={{
      fontSize: 13,
      color: "#64748B",
      fontWeight: 600,
    }}
  >
    Step {step + 1} of {STEPS.length}
  </div>

  {step < STEPS.length - 1 ? (
    <button
      onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
      style={{
        padding: "12px 26px",
        borderRadius: 12,
        border: "none",
        background: "#2563EB",
        color: "#FFFFFF",
        cursor: "pointer",
        fontWeight: 600,
        fontSize: 14,
        transition: ".25s",
      }}
    >
      Next →
    </button>
  ) : (
    <button
      style={{
        padding: "12px 30px",
        borderRadius: 12,
        border: "none",
        background: "#16A34A",
        color: "#FFFFFF",
        cursor: "pointer",
        fontWeight: 700,
        fontSize: 14,
      }}
    >
      ✓ Submit Registration
    </button>
  )}
</div>
      </Box>
    </div>
  );
}

// ─── Reports ──────────────────────────────────────────────────────────────────
function ReportsView() {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
      {/* Report Filters */}
<Box
  style={{
    padding: 24,
    borderRadius: 18,
    background: "#FFFFFF",
    boxShadow: "0 2px 10px rgba(15,23,42,.06)",
  }}
>
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 22,
    }}
  >
    <div>
      <h2
        style={{
          margin: 0,
          fontSize: 22,
          color: "#0F172A",
          fontWeight: 700,
        }}
      >
        Reports & Analytics
      </h2>

      <p
        style={{
          marginTop: 6,
          color: "#64748B",
          fontSize: 13,
        }}
      >
        Generate detailed import reports and export them.
      </p>
    </div>

    <button
      style={{
        background: "#2563EB",
        color: "#FFFFFF",
        border: "none",
        padding: "12px 22px",
        borderRadius: 12,
        cursor: "pointer",
        fontWeight: 600,
      }}
    >
      Generate Report
    </button>
  </div>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(5,1fr)",
      gap: 18,
    }}
  >
    {[
      {
        label: "Date Range",
        options: [
          "This Month",
          "This Quarter",
          "This Year",
          "Custom",
        ],
      },
      {
        label: "Product",
        options: [
          "All Products",
          "Steel",
          "Wheat",
          "Palm Oil",
        ],
      },
      {
        label: "Company",
        options: [
          "All Companies",
          "Al-Rashid Trading",
          "National Trade Corp.",
        ],
      },
      {
        label: "Country",
        options: [
          "All Countries",
          "China",
          "India",
          "USA",
        ],
      },
      {
        label: "Currency",
        options: [
          "All",
          "USD",
          "EUR",
          "GBP",
          "AED",
        ],
      },
    ].map((f, i) => (
      <div key={i}>
        <label
          style={{
            display: "block",
            marginBottom: 8,
            fontSize: 12,
            fontWeight: 600,
            color: "#475569",
          }}
        >
          {f.label}
        </label>

        <select
          style={{
            width: "100%",
            height: 42,
            borderRadius: 10,
            border: "1px solid #CBD5E1",
            padding: "0 12px",
            fontSize: 13,
            background: "#FFFFFF",
            cursor: "pointer",
          }}
        >
          {f.options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
    ))}
  </div>
</Box>

      {/* Report Actions */}
<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 14,
    flexWrap: "wrap",
  }}
>
  <div
    style={{
      display: "flex",
      gap: 12,
      flexWrap: "wrap",
    }}
  >
    {[
      {
        label: "Export PDF",
        icon: Download,
        color: "#DC2626",
      },
      {
        label: "Export Excel",
        icon: Download,
        color: "#16A34A",
      },
      {
        label: "Print Report",
        icon: Printer,
        color: "#2563EB",
      },
      {
        label: "Refresh",
        icon: RefreshCw,
        color: "#475569",
      },
    ].map((btn, i) => {
      const Icon = btn.icon;

      return (
        <button
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "11px 18px",
            background: "#FFFFFF",
            border: "1px solid #CBD5E1",
            borderRadius: 12,
            cursor: "pointer",
            fontWeight: 600,
            fontSize: 13,
            color: btn.color,
            transition: ".25s",
            boxShadow: "0 2px 8px rgba(15,23,42,.05)",
          }}
        >
          <Icon size={16} />
          {btn.label}
        </button>
      );
    })}
  </div>

  <div
    style={{
      color: "#64748B",
      fontSize: 13,
      fontWeight: 600,
    }}
  >
    Last Updated: Today • 09:45 AM
  </div>
</div>

      {/* Chart grid */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <Box
  style={{
    borderRadius: 18,
    overflow: "hidden",
    background: "#FFFFFF",
    boxShadow: "0 2px 10px rgba(15,23,42,.06)",
  }}
>
  <BoxHead title="Monthly Import Volume" />

  <div style={{ padding: "22px" }}>
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={monthlyTrend}>
        <defs>
          <linearGradient id="reportArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#2563EB" stopOpacity={0.35} />
            <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
          </linearGradient>
        </defs>

        <CartesianGrid
          stroke="#E2E8F0"
          strokeDasharray="4 4"
          vertical={false}
        />

        <XAxis
          dataKey="month"
          axisLine={false}
          tickLine={false}
          tick={{
            fill: "#64748B",
            fontSize: 12,
          }}
        />

        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{
            fill: "#64748B",
            fontSize: 12,
          }}
          tickFormatter={(v) => `${v / 1000}K`}
        />

        <Tooltip content={<Tip />} />

        <Area
          type="monotone"
          dataKey="Imports"
          stroke="#2563EB"
          strokeWidth={3}
          fill="url(#reportArea)"
          dot={{
            r: 4,
            fill: "#2563EB",
          }}
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
</Box>
      </div>
    </div>
  );
}

// ─── Users & Role Management ──────────────────────────────────────────────────
function UsersView() {
  const [perms, setPerms] = useState<Record<string, boolean>>(DEFAULT_PERMS);

  return (
    <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>

      {/* User Profile */}
      <div style={{ width: 330 }}>
        <Box
          style={{
            padding: 24,
            borderRadius: 18,
            background: "#FFFFFF",
            boxShadow: "0 2px 10px rgba(15,23,42,.06)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: "50%",
                background: "#2563EB",
                color: "#FFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 28,
                marginBottom: 14,
              }}
            >
              AM
            </div>

            <h3
              style={{
                margin: 0,
                color: "#0F172A",
                fontSize: 18,
              }}
            >
              Ahmad Al-Mansoori
            </h3>

            <span
              style={{
                marginTop: 8,
                padding: "6px 14px",
                background: "#DBEAFE",
                color: "#2563EB",
                borderRadius: 999,
                fontWeight: 600,
                fontSize: 12,
              }}
            >
              Trade Regulator
            </span>

            <div style={{ marginTop: 12 }}>
              <StatusBadge status="Active" />
            </div>
          </div>

          <div style={{ marginTop: 26 }}>
            {[
              ["Email", "a.mansoori@authority.gov"],
              ["Phone", "+971 50 234 5678"],
              ["Department", "Trade Regulation"],
              ["Role", "Senior Trade Officer"],
              ["Last Login", "16 Nov 2024 09:14"],
            ].map(([l, v], i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom:
                    i !== 4 ? "1px solid #E2E8F0" : "none",
                }}
              >
                <span
                  style={{
                    color: "#64748B",
                    fontSize: 12,
                  }}
                >
                  {l}
                </span>

                <span
                  style={{
                    color: "#0F172A",
                    fontWeight: 600,
                    fontSize: 12,
                  }}
                >
                  {v}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 24,
            }}
          >
            <Btn gold style={{ flex: 1 }}>
              Edit User
            </Btn>

            <Btn style={{ flex: 1 }}>
              Suspend
            </Btn>
          </div>
        </Box>
      </div>

      {/* Permissions */}
      <div style={{ flex: 1 }}>
        <Box
          style={{
            borderRadius: 18,
            overflow: "hidden",
            background: "#FFFFFF",
            boxShadow: "0 2px 10px rgba(15,23,42,.06)",
          }}
        >
          <BoxHead
            title="Module Permissions"
            action={
              <div style={{ display: "flex", gap: 10 }}>
                <Btn sm>Reset</Btn>
                <Btn sm gold>
                  Save Changes
                </Btn>
              </div>
            }
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 120px",
              padding: "14px 24px",
              background: "#F8FAFC",
              borderBottom: "1px solid #E2E8F0",
              fontWeight: 700,
              color: "#64748B",
              fontSize: 12,
            }}
          >
            <div>Module</div>
            <div style={{ textAlign: "center" }}>
              Access
            </div>
          </div>

          {MODULES.map((mod, i) => (
            <div
              key={mod}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 120px",
                alignItems: "center",
                padding: "16px 24px",
                borderBottom:
                  i !== MODULES.length - 1
                    ? "1px solid #F1F5F9"
                    : "none",
              }}
            >
              <div
                style={{
                  color: "#0F172A",
                  fontWeight: 500,
                }}
              >
                {mod}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <input
                  type="checkbox"
                  checked={perms[mod]}
                  onChange={() =>
                    setPerms((p) => ({
                      ...p,
                      [mod]: !p[mod],
                    }))
                  }
                  style={{
                    width: 20,
                    height: 20,
                    cursor: "pointer",
                    accentColor: "#2563EB",
                  }}
                />
              </div>
            </div>
          ))}
        </Box>
      </div>

    </div>
  );
}

// ─── Company Dashboard ────────────────────────────────────────────────────────
function CompanyDashboardView({ setActive }: { setActive:(p:string)=>void }) {
  const kpis = [
    { title:"Allocated Quota", value:"14,200 MT", sub:"FY 2024 Allocation", icon:Layers, color:"#2563EB" },
    { title:"Imported", value:"11,400 MT", sub:"Used Quota", icon:Truck, color:"#16A34A" },
    { title:"Remaining", value:"2,800 MT", sub:"Available", icon:TrendingUp, color:"#F59E0B" },
    { title:"Import Value", value:"$6.84M", sub:"Year To Date", icon:DollarSign, color:"#7C3AED" },
  ];

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:24 }}>

      {/* Company Header */}
      <Box
        style={{
          padding:"24px",
          borderRadius:18,
          background:"#FFFFFF",
          boxShadow:"0 2px 10px rgba(15,23,42,.06)"
        }}
      >
        <div style={{
          display:"flex",
          justifyContent:"space-between",
          alignItems:"center"
        }}>

          <div style={{ display:"flex", gap:18, alignItems:"center" }}>

            <div
              style={{
                width:64,
                height:64,
                borderRadius:16,
                background:"#2563EB",
                color:"#FFF",
                display:"flex",
                alignItems:"center",
                justifyContent:"center",
                fontSize:22,
                fontWeight:700
              }}
            >
              AR
            </div>

            <div>
              <div
                style={{
                  fontSize:22,
                  fontWeight:700,
                  color:"#0F172A"
                }}
              >
                Al-Rashid Trading Co.
              </div>

              <div
                style={{
                  marginTop:6,
                  color:"#64748B",
                  fontSize:14
                }}
              >
                Steel Import License • TL-2024-0042
              </div>

              <div
                style={{
                  marginTop:4,
                  color:"#94A3B8",
                  fontSize:13
                }}
              >
                Valid until 31 Dec 2024
              </div>
            </div>

          </div>

          <Btn
            gold
            onClick={() => setActive("import-transactions")}
          >
            <Plus size={14}/>
            Register Import
          </Btn>

        </div>
      </Box>

      {/* KPI Cards */}

      <div
        style={{
          display:"grid",
          gridTemplateColumns:"repeat(4,1fr)",
          gap:18
        }}
      >
        {kpis.map((k,i)=>{

          const Icon=k.icon;

          return(

            <div
              key={i}
              style={{
                background:"#FFF",
                borderRadius:18,
                padding:22,
                boxShadow:"0 2px 10px rgba(15,23,42,.06)"
              }}
            >

              <div
                style={{
                  width:46,
                  height:46,
                  borderRadius:12,
                  background:k.color+"15",
                  display:"flex",
                  alignItems:"center",
                  justifyContent:"center",
                  marginBottom:16
                }}
              >
                <Icon size={22} color={k.color}/>
              </div>

              <div
                style={{
                  fontSize:30,
                  fontWeight:700,
                  color:"#0F172A"
                }}
              >
                {k.value}
              </div>

              <div
                style={{
                  marginTop:6,
                  fontWeight:600,
                  color:"#334155"
                }}
              >
                {k.title}
              </div>

              <div
                style={{
                  marginTop:4,
                  fontSize:13,
                  color:"#94A3B8"
                }}
              >
                {k.sub}
              </div>

            </div>

          )

        })}
      </div>

      {/* Quota Progress */}

      <Box
        style={{
          padding:24,
          borderRadius:18,
          background:"#FFF",
          boxShadow:"0 2px 10px rgba(15,23,42,.06)"
        }}
      >

        <div
          style={{
            display:"flex",
            justifyContent:"space-between",
            marginBottom:16
          }}
        >
          <span
            style={{
              fontWeight:700,
              color:"#0F172A",
              fontSize:18
            }}
          >
            Quota Utilization
          </span>

          <span
            style={{
              color:"#2563EB",
              fontWeight:700
            }}
          >
            80.3%
          </span>
        </div>

        <div
          style={{
            height:14,
            background:"#E2E8F0",
            borderRadius:999,
            overflow:"hidden"
          }}
        >
          <div
            style={{
              width:"80.3%",
              height:"100%",
              background:"#2563EB"
            }}
          />
        </div>

        <div
          style={{
            display:"flex",
            justifyContent:"space-between",
            marginTop:10,
            color:"#64748B",
            fontSize:13
          }}
        >
          <span>0 MT</span>
          <span>11,400 of 14,200 MT Used</span>
          <span>14,200 MT</span>
        </div>

      </Box>

      {/* Recent History */}

      <Box
        style={{
          padding:24,
          borderRadius:18,
          background:"#FFF",
          boxShadow:"0 2px 10px rgba(15,23,42,.06)"
        }}
      >

        <BoxHead
          title="Recent Import History"
          action={
            <Btn
              gold
              onClick={()=>setActive("import-transactions")}
            >
              <Plus size={12}/>
              Register Import
            </Btn>
          }
        />

        <div style={{ overflowX:"auto" }}>

          <table
            style={{
              width:"100%",
              borderCollapse:"collapse",
              marginTop:18
            }}
          >

            <thead>

              <tr
                style={{
                  borderBottom:"1px solid #E2E8F0"
                }}
              >

                {[
                  "License",
                  "Product",
                  "Quantity",
                  "Country",
                  "Supplier",
                  "Date",
                  "Status",
                  "Value"
                ].map(h=>(

                  <th
                    key={h}
                    style={{
                      padding:"14px",
                      textAlign:"left",
                      fontSize:12,
                      color:"#64748B",
                      fontWeight:700
                    }}
                  >
                    {h}
                  </th>

                ))}

              </tr>

            </thead>

            <tbody>

              {companyTx.map((t,i)=>(

                <tr
                  key={i}
                  style={{
                    borderBottom:"1px solid #F1F5F9"
                  }}
                >

                  <td style={{padding:14}}>{t.license}</td>
                  <td style={{padding:14}}>{t.product}</td>
                  <td style={{padding:14}}>{t.quantity}</td>
                  <td style={{padding:14}}>{t.country}</td>
                  <td style={{padding:14}}>{t.supplier}</td>
                  <td style={{padding:14}}>{t.date}</td>
                  <td style={{padding:14}}>
                    <StatusBadge status={t.status}/>
                  </td>
                  <td style={{padding:14}}>{t.value}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </Box>

    </div>
  );
}

// ─── Placeholder ──────────────────────────────────────────────────────────────
function PlaceholderView({ title }: { title:string }) {
  return (
    <Box style={{ padding:60, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:380 }}>
      <div style={{ width:60, height:60, borderRadius:16, background:C.goldA10, border:`1px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:16 }}>
        <FileText size={26} style={{ color:C.gold }}/>
      </div>
      <div style={{ color:C.text, fontSize:17, fontWeight:700, marginBottom:8 }}>{title}</div>
      <div style={{ color:C.muted, fontSize:12 }}>This module is currently under development.</div>
    </Box>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("dashboard");

  const renderView = () => {
    switch(active) {
      case "dashboard":            return <DashboardView/>;
      case "national-quota":       return <NationalQuotaView/>;
      case "quota-allocation":     return <QuotaAllocationView/>;
      case "import-transactions":  return <ImportFormView/>;
      case "reports": case "company-reports": case "country-reports":
      case "supplier-reports": case "currency-reports": case "import-value-reports":
                                   return <ReportsView/>;
      case "users": case "roles":  return <UsersView/>;
      case "company-dashboard":    return <CompanyDashboardView setActive={setActive}/>;
      default:
        return <PlaceholderView title={active.split("-").map(w=>w[0].toUpperCase()+w.slice(1)).join(" ")}/>;
    }
  };

  return (
    <div style={{ display:"flex", height:"100vh", background:C.bg, fontFamily:"'Plus Jakarta Sans',sans-serif", color:C.text, overflow:"hidden" }}>
      <Sidebar active={active} setActive={setActive}/>
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        <Header active={active}/>
        <div style={{ flex:1, display:"flex", overflow:"hidden" }}>
          <main style={{ flex:1, overflowY:"auto", padding:22, scrollbarWidth:"none" }}>
            {renderView()}
          </main>
    
        </div>
      </div>
    </div>
  );
}
