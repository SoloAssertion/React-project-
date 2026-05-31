import { useState, useEffect } from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import {
  Users, TrendingUp, MousePointerClick, Activity,
  LayoutDashboard, BarChart2, Globe, Settings, Bell,
  Search, ChevronUp, ChevronDown, ArrowUpRight, ArrowDownRight,
  Menu, X, RefreshCw, Download, Filter, Circle
} from "lucide-react";

/* ── TOKENS ─────────────────────────────────── */
const T = {
  bg:       "#080C14",
  surface:  "#0D1117",
  card:     "#111827",
  border:   "#1F2937",
  accent:   "#3B82F6",
  accentLo: "#1D4ED8",
  green:    "#10B981",
  red:      "#EF4444",
  amber:    "#F59E0B",
  muted:    "#6B7280",
  sub:      "#374151",
  text:     "#F9FAFB",
  textSub:  "#9CA3AF",
};

/* ── FAKE DATA ────────────────────────────────── */
const areaData = [
  { m:"Jan", users:3200, sessions:5100, revenue:12400 },
  { m:"Feb", users:4100, sessions:6300, revenue:15200 },
  { m:"Mar", users:3800, sessions:5800, revenue:13900 },
  { m:"Apr", users:5200, sessions:8100, revenue:19800 },
  { m:"May", users:6100, sessions:9400, revenue:23100 },
  { m:"Jun", users:5700, sessions:8700, revenue:21500 },
  { m:"Jul", users:7300, sessions:11200, revenue:28400 },
  { m:"Aug", users:8100, sessions:12500, revenue:31700 },
  { m:"Sep", users:7600, sessions:11800, revenue:29200 },
  { m:"Oct", users:9200, sessions:14100, revenue:36800 },
  { m:"Nov", users:10400, sessions:16200, revenue:41300 },
  { m:"Dec", users:11800, sessions:18400, revenue:47600 },
];

const barData = [
  { day:"Mon", organic:420, paid:280, referral:190 },
  { day:"Tue", organic:380, paid:310, referral:210 },
  { day:"Wed", organic:510, paid:260, referral:170 },
  { day:"Thu", organic:480, paid:340, referral:230 },
  { day:"Fri", organic:620, paid:290, referral:250 },
  { day:"Sat", organic:340, paid:180, referral:140 },
  { day:"Sun", organic:290, paid:160, referral:120 },
];

const pieData = [
  { name:"Organic Search", value:38, color:"#3B82F6" },
  { name:"Direct",         value:24, color:"#10B981" },
  { name:"Social Media",   value:19, color:"#F59E0B" },
  { name:"Referral",       value:12, color:"#8B5CF6" },
  { name:"Email",          value:7,  color:"#EC4899" },
];

const recentUsers = [
  { name:"Priya Sharma",    email:"priya@techco.io",    plan:"Pro",       mrr:"$79",  status:"active",   avatar:"PS", loc:"Mumbai" },
  { name:"Arjun Mehta",     email:"arjun@startup.in",   plan:"Business",  mrr:"$199", status:"active",   avatar:"AM", loc:"Bangalore" },
  { name:"Sarah Chen",      email:"s.chen@growfast.com", plan:"Pro",       mrr:"$79",  status:"trial",    avatar:"SC", loc:"Singapore" },
  { name:"Rahul Verma",     email:"rahul@saasify.co",   plan:"Starter",   mrr:"$29",  status:"active",   avatar:"RV", loc:"Delhi" },
  { name:"Lena Müller",     email:"lena@eurogrow.de",   plan:"Business",  mrr:"$199", status:"churned",  avatar:"LM", loc:"Berlin" },
  { name:"James Okafor",    email:"j.okafor@scale.ng",  plan:"Pro",       mrr:"$79",  status:"active",   avatar:"JO", loc:"Lagos" },
];

const KPIS = [
  { label:"Total Users",    value:"11,847",  delta:"+18.2%", up:true,  icon:Users,          color:"#3B82F6", sub:"vs last month" },
  { label:"Monthly Revenue",value:"$47,612", delta:"+12.6%", up:true,  icon:TrendingUp,     color:"#10B981", sub:"vs last month" },
  { label:"Conversion Rate",value:"3.84%",   delta:"-0.3%",  up:false, icon:MousePointerClick, color:"#F59E0B", sub:"vs last month" },
  { label:"Avg Session",    value:"4m 32s",  delta:"+8.1%",  up:true,  icon:Activity,       color:"#8B5CF6", sub:"vs last month" },
];

const NAV = [
  { label:"Overview",   icon:LayoutDashboard, active:true  },
  { label:"Analytics",  icon:BarChart2,        active:false },
  { label:"Audience",   icon:Users,            active:false },
  { label:"Acquisition",icon:Globe,            active:false },
  { label:"Settings",   icon:Settings,         active:false },
];

/* ── CUSTOM TOOLTIP ────────────────────────────── */
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:10, padding:"10px 14px", fontSize:12 }}>
      <p style={{ color:T.textSub, marginBottom:6, fontWeight:600 }}>{label}</p>
      {payload.map((p,i) => (
        <div key={i} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:3 }}>
          <div style={{ width:8, height:8, borderRadius:"50%", background:p.color }}/>
          <span style={{ color:T.textSub }}>{p.name}:</span>
          <span style={{ color:T.text, fontWeight:700 }}>
            {typeof p.value === "number" && p.name === "revenue" ? `$${p.value.toLocaleString()}` : p.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
};

/* ── STATUS BADGE ─────────────────────────────── */
const Badge = ({ s }) => {
  const map = { active:["#10B981","#064E3B"], trial:["#F59E0B","#451A03"], churned:["#EF4444","#450A0A"] };
  const [fg, bg] = map[s] || [T.muted, T.sub];
  return (
    <span style={{ background:bg, color:fg, borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:700, textTransform:"capitalize" }}>
      {s}
    </span>
  );
};

/* ══════════════════════════════════════════════
   MAIN APP
══════════════════════════════════════════════ */
export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav, setActiveNav] = useState("Overview");
  const [chartTab, setChartTab] = useState("users");
  const [notifs, setNotifs] = useState(3);
  const [refresh, setRefresh] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    setTimeout(() => setLoaded(true), 100);
  }, []);

  const handleRefresh = () => {
    setRefresh(true);
    setTimeout(() => setRefresh(false), 1000);
  };

  const isMobile = window.innerWidth < 768;

  return (
    <div style={{
      display:"flex", height:"100vh", background:T.bg,
      fontFamily:"'Syne', sans-serif", color:T.text,
      overflow:"hidden", opacity: loaded ? 1 : 0,
      transition:"opacity 0.4s ease",
    }}>

      {/* ── SIDEBAR ──────────────────────────────── */}
      <aside style={{
        width: sidebarOpen ? 220 : 64,
        background: T.surface,
        borderRight: `1px solid ${T.border}`,
        display:"flex", flexDirection:"column",
        transition:"width 0.25s cubic-bezier(.4,0,.2,1)",
        flexShrink:0, zIndex:20, overflow:"hidden",
      }}>
        {/* Logo */}
        <div style={{ padding:"20px 16px", borderBottom:`1px solid ${T.border}`, display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:32, height:32, borderRadius:8, background:`linear-gradient(135deg, ${T.accent}, #8B5CF6)`,
            display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <BarChart2 size={16} color="#fff"/>
          </div>
          {sidebarOpen && (
            <div>
              <div style={{ fontSize:15, fontWeight:800, letterSpacing:"-0.02em" }}>Metrik</div>
              <div style={{ fontSize:10, color:T.muted, fontFamily:"'DM Mono', monospace" }}>Analytics OS</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav style={{ flex:1, padding:"12px 8px" }}>
          {NAV.map(item => {
            const Icon = item.icon;
            const isActive = activeNav === item.label;
            return (
              <button key={item.label} onClick={() => setActiveNav(item.label)}
                style={{ width:"100%", display:"flex", alignItems:"center",
                  gap:10, padding:"10px 12px", borderRadius:8, border:"none",
                  background: isActive ? `${T.accent}18` : "transparent",
                  color: isActive ? T.accent : T.muted,
                  cursor:"pointer", marginBottom:2, transition:"all .15s",
                  borderLeft: isActive ? `3px solid ${T.accent}` : "3px solid transparent",
                  whiteSpace:"nowrap",
                }}>
                <Icon size={16} strokeWidth={isActive ? 2.5 : 1.8} style={{ flexShrink:0 }}/>
                {sidebarOpen && <span style={{ fontSize:13, fontWeight: isActive ? 700 : 500 }}>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* User */}
        <div style={{ padding:"12px 8px", borderTop:`1px solid ${T.border}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 10px", borderRadius:8 }}>
            <div style={{ width:30, height:30, borderRadius:"50%", background:`linear-gradient(135deg, ${T.accent}, #8B5CF6)`,
              display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, fontSize:12, fontWeight:800 }}>
              PG
            </div>
            {sidebarOpen && (
              <div style={{ overflow:"hidden" }}>
                <div style={{ fontSize:12, fontWeight:700, whiteSpace:"nowrap" }}>Parth Gaikwad</div>
                <div style={{ fontSize:10, color:T.muted, fontFamily:"'DM Mono', monospace", whiteSpace:"nowrap" }}>Admin</div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* ── MAIN ─────────────────────────────────── */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>

        {/* TOP NAV */}
        <header style={{ height:58, background:T.surface, borderBottom:`1px solid ${T.border}`,
          display:"flex", alignItems:"center", padding:"0 20px", gap:16, flexShrink:0 }}>
          <button onClick={() => setSidebarOpen(o => !o)}
            style={{ background:"none", border:`1px solid ${T.border}`, color:T.muted,
              cursor:"pointer", padding:6, borderRadius:7, display:"flex" }}>
            {sidebarOpen ? <X size={15}/> : <Menu size={15}/>}
          </button>

          {/* Search */}
          <div style={{ flex:1, maxWidth:340, display:"flex", alignItems:"center",
            background:T.card, border:`1px solid ${T.border}`, borderRadius:8,
            padding:"7px 12px", gap:8 }}>
            <Search size={13} color={T.muted}/>
            <input placeholder="Search metrics, users…"
              style={{ background:"none", border:"none", outline:"none", color:T.text,
                fontSize:13, fontFamily:"'Syne', sans-serif", width:"100%" }}/>
          </div>

          <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:10 }}>
            {/* Refresh */}
            <button onClick={handleRefresh}
              style={{ background:"none", border:`1px solid ${T.border}`, color:T.muted,
                cursor:"pointer", padding:7, borderRadius:7, display:"flex",
                transition:"transform .4s", transform: refresh ? "rotate(360deg)" : "rotate(0deg)" }}>
              <RefreshCw size={14}/>
            </button>

            {/* Download */}
            <button style={{ background:"none", border:`1px solid ${T.border}`, color:T.muted,
              cursor:"pointer", padding:7, borderRadius:7, display:"flex" }}>
              <Download size={14}/>
            </button>

            {/* Bell */}
            <div style={{ position:"relative" }}>
              <button onClick={() => setNotifs(0)}
                style={{ background:"none", border:`1px solid ${T.border}`, color:T.muted,
                  cursor:"pointer", padding:7, borderRadius:7, display:"flex" }}>
                <Bell size={14}/>
              </button>
              {notifs > 0 && (
                <div style={{ position:"absolute", top:-4, right:-4, width:16, height:16,
                  background:T.red, borderRadius:"50%", fontSize:9, fontWeight:800,
                  display:"flex", alignItems:"center", justifyContent:"center", color:"#fff" }}>
                  {notifs}
                </div>
              )}
            </div>

            {/* Date */}
            <div style={{ fontSize:11, color:T.muted, fontFamily:"'DM Mono', monospace",
              background:T.card, border:`1px solid ${T.border}`, borderRadius:7, padding:"6px 10px" }}>
              Dec 2024
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <main style={{ flex:1, overflowY:"auto", padding:"22px 24px", display:"flex", flexDirection:"column", gap:20 }}>

          {/* Page title */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div>
              <h1 style={{ fontSize:22, fontWeight:800, letterSpacing:"-0.03em", marginBottom:3 }}>
                Overview
              </h1>
              <p style={{ fontSize:12, color:T.muted, fontFamily:"'DM Mono', monospace" }}>
                Jan 1 – Dec 31, 2024 • All channels
              </p>
            </div>
            <div style={{ display:"flex", gap:8 }}>
              {["7D","30D","90D","1Y"].map((r,i) => (
                <button key={r}
                  style={{ background: i===3 ? T.accent : T.card, color: i===3 ? "#fff" : T.muted,
                    border:`1px solid ${i===3 ? T.accent : T.border}`, borderRadius:7,
                    padding:"6px 12px", fontSize:11, fontWeight:700, cursor:"pointer",
                    fontFamily:"'DM Mono', monospace" }}>
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* ── KPI CARDS ── */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(190px,1fr))", gap:14 }}>
            {KPIS.map((k, i) => {
              const Icon = k.icon;
              return (
                <div key={i} style={{
                  background:T.card, border:`1px solid ${T.border}`, borderRadius:14,
                  padding:"18px 20px", position:"relative", overflow:"hidden",
                  animation:`fadeUp .4s ${i*0.07}s both`,
                }}>
                  {/* Glow accent */}
                  <div style={{ position:"absolute", top:-20, right:-20, width:80, height:80,
                    background:k.color, borderRadius:"50%", opacity:.06 }}/>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                    <div style={{ width:36, height:36, borderRadius:9, background:`${k.color}18`,
                      display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <Icon size={16} color={k.color}/>
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:4,
                      color: k.up ? T.green : T.red, fontSize:12, fontWeight:700 }}>
                      {k.up ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>}
                      {k.delta}
                    </div>
                  </div>
                  <div style={{ fontSize:26, fontWeight:800, letterSpacing:"-0.04em", marginBottom:4 }}>
                    {k.value}
                  </div>
                  <div style={{ fontSize:12, color:T.muted }}>{k.label}</div>
                  <div style={{ fontSize:10, color:T.sub, marginTop:2, fontFamily:"'DM Mono', monospace" }}>{k.sub}</div>
                </div>
              );
            })}
          </div>

          {/* ── AREA CHART ── */}
          <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:14, padding:"20px 22px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
              <div>
                <div style={{ fontSize:15, fontWeight:800, marginBottom:3 }}>Growth Trends</div>
                <div style={{ fontSize:11, color:T.muted, fontFamily:"'DM Mono', monospace" }}>12-month overview</div>
              </div>
              <div style={{ display:"flex", gap:6 }}>
                {["users","sessions","revenue"].map(tab => (
                  <button key={tab} onClick={() => setChartTab(tab)}
                    style={{ background: chartTab===tab ? T.accent : T.surface,
                      color: chartTab===tab ? "#fff" : T.muted,
                      border:`1px solid ${chartTab===tab ? T.accent : T.border}`,
                      borderRadius:7, padding:"5px 12px", fontSize:11, fontWeight:700,
                      cursor:"pointer", textTransform:"capitalize",
                      fontFamily:"'Syne', sans-serif" }}>
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={areaData} margin={{ top:5, right:10, left:-20, bottom:0 }}>
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor={T.accent} stopOpacity={0.25}/>
                    <stop offset="95%" stopColor={T.accent} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={T.border} strokeDasharray="3 3" vertical={false}/>
                <XAxis dataKey="m" tick={{ fontSize:11, fill:T.muted, fontFamily:"'DM Mono'" }} axisLine={false} tickLine={false}/>
                <YAxis tick={{ fontSize:10, fill:T.muted, fontFamily:"'DM Mono'" }} axisLine={false} tickLine={false}
                  tickFormatter={v => chartTab==="revenue" ? `$${(v/1000).toFixed(0)}k` : v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}/>
                <Tooltip content={<CustomTooltip/>}/>
                <Area type="monotone" dataKey={chartTab} stroke={T.accent} strokeWidth={2.5}
                  fill="url(#grad)" dot={false} activeDot={{ r:5, fill:T.accent }}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* ── BAR + PIE ROW ── */}
          <div style={{ display:"grid", gridTemplateColumns:"1.6fr 1fr", gap:14 }}>

            {/* Bar chart */}
            <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:14, padding:"20px 22px" }}>
              <div style={{ fontSize:15, fontWeight:800, marginBottom:4 }}>Traffic by Channel</div>
              <div style={{ fontSize:11, color:T.muted, fontFamily:"'DM Mono', monospace", marginBottom:18 }}>This week</div>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={barData} margin={{ top:0, right:0, left:-24, bottom:0 }} barSize={8} barGap={3}>
                  <CartesianGrid stroke={T.border} strokeDasharray="3 3" vertical={false}/>
                  <XAxis dataKey="day" tick={{ fontSize:11, fill:T.muted, fontFamily:"'DM Mono'" }} axisLine={false} tickLine={false}/>
                  <YAxis tick={{ fontSize:10, fill:T.muted, fontFamily:"'DM Mono'" }} axisLine={false} tickLine={false}/>
                  <Tooltip content={<CustomTooltip/>}/>
                  <Bar dataKey="organic"  fill="#3B82F6" radius={[4,4,0,0]} name="organic"/>
                  <Bar dataKey="paid"     fill="#10B981" radius={[4,4,0,0]} name="paid"/>
                  <Bar dataKey="referral" fill="#8B5CF6" radius={[4,4,0,0]} name="referral"/>
                </BarChart>
              </ResponsiveContainer>
              <div style={{ display:"flex", gap:14, marginTop:10 }}>
                {[["Organic","#3B82F6"],["Paid","#10B981"],["Referral","#8B5CF6"]].map(([l,c])=>(
                  <div key={l} style={{ display:"flex", alignItems:"center", gap:5, fontSize:11, color:T.muted }}>
                    <div style={{ width:8, height:8, borderRadius:2, background:c }}/>
                    {l}
                  </div>
                ))}
              </div>
            </div>

            {/* Pie chart */}
            <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:14, padding:"20px 22px" }}>
              <div style={{ fontSize:15, fontWeight:800, marginBottom:4 }}>Traffic Sources</div>
              <div style={{ fontSize:11, color:T.muted, fontFamily:"'DM Mono', monospace", marginBottom:8 }}>All time</div>
              <ResponsiveContainer width="100%" height={150}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={42} outerRadius={68}
                    paddingAngle={3} dataKey="value" strokeWidth={0}>
                    {pieData.map((e,i) => <Cell key={i} fill={e.color}/>)}
                  </Pie>
                  <Tooltip formatter={(v) => [`${v}%`, ""]} contentStyle={{
                    background:T.card, border:`1px solid ${T.border}`, borderRadius:8, fontSize:12
                  }}/>
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display:"flex", flexDirection:"column", gap:5, marginTop:6 }}>
                {pieData.map(d => (
                  <div key={d.name} style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:11, color:T.textSub }}>
                      <div style={{ width:7, height:7, borderRadius:"50%", background:d.color }}/>
                      {d.name}
                    </div>
                    <span style={{ fontSize:11, fontWeight:700, fontFamily:"'DM Mono', monospace" }}>{d.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── USERS TABLE ── */}
          <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:14, padding:"20px 22px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
              <div>
                <div style={{ fontSize:15, fontWeight:800, marginBottom:2 }}>Recent Users</div>
                <div style={{ fontSize:11, color:T.muted, fontFamily:"'DM Mono', monospace" }}>Latest signups & activity</div>
              </div>
              <button style={{ background:T.surface, border:`1px solid ${T.border}`, color:T.muted,
                borderRadius:7, padding:"6px 12px", fontSize:11, fontWeight:700,
                cursor:"pointer", display:"flex", alignItems:"center", gap:5,
                fontFamily:"'Syne', sans-serif" }}>
                <Filter size={11}/> Filter
              </button>
            </div>

            {/* Table header */}
            <div style={{ display:"grid", gridTemplateColumns:"2fr 1.4fr 0.8fr 0.8fr 0.9fr",
              padding:"8px 12px", marginBottom:4 }}>
              {["User","Location","Plan","MRR","Status"].map(h => (
                <div key={h} style={{ fontSize:10, color:T.muted, fontWeight:700,
                  textTransform:"uppercase", letterSpacing:"0.08em", fontFamily:"'DM Mono', monospace" }}>
                  {h}
                </div>
              ))}
            </div>

            {recentUsers.map((u, i) => (
              <div key={i} style={{ display:"grid", gridTemplateColumns:"2fr 1.4fr 0.8fr 0.8fr 0.9fr",
                padding:"11px 12px", borderRadius:8, alignItems:"center",
                transition:"background .12s", cursor:"default",
                background: i%2===0 ? "transparent" : `${T.surface}66`,
              }}
                onMouseEnter={e => e.currentTarget.style.background = `${T.accent}09`}
                onMouseLeave={e => e.currentTarget.style.background = i%2===0 ? "transparent" : `${T.surface}66`}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:32, height:32, borderRadius:"50%",
                    background:`linear-gradient(135deg, ${T.accent}88, #8B5CF688)`,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:11, fontWeight:800, flexShrink:0 }}>
                    {u.avatar}
                  </div>
                  <div>
                    <div style={{ fontSize:13, fontWeight:700 }}>{u.name}</div>
                    <div style={{ fontSize:10, color:T.muted, fontFamily:"'DM Mono', monospace" }}>{u.email}</div>
                  </div>
                </div>
                <div style={{ fontSize:12, color:T.textSub }}>{u.loc}</div>
                <div style={{ fontSize:12, color:T.textSub }}>{u.plan}</div>
                <div style={{ fontSize:12, fontWeight:700, fontFamily:"'DM Mono', monospace", color:T.green }}>{u.mrr}</div>
                <Badge s={u.status}/>
              </div>
            ))}
          </div>

          {/* Bottom space */}
          <div style={{ height:8 }}/>
        </main>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(16px); }
          to   { opacity:1; transform:translateY(0); }
        }
        ::-webkit-scrollbar { width:4px; }
        ::-webkit-scrollbar-thumb { background:#1F2937; border-radius:4px; }
        * { box-sizing:border-box; margin:0; padding:0; }
        button { font-family:'Syne',sans-serif; }
        input::placeholder { color:#4B5563; }
      `}</style>
    </div>
  );
}
