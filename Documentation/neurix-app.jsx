import { useState, useEffect, useRef } from "react";

// ─── COLOUR PALETTE ──────────────────────────────────────────────
// #8F4138  primary   (deep terracotta)
// #B28A67  secondary (warm sand)
// #D1BEA0  accent    (light parchment)
// #4A3A2E  dark      (espresso brown)
// ─────────────────────────────────────────────────────────────────

const C = {
  primary:   "#8F4138",
  secondary: "#B28A67",
  accent:    "#D1BEA0",
  dark:      "#4A3A2E",
  // derived
  primaryLight: "#a8524a",
  primaryDark:  "#6d2f28",
  bg:           "#faf8f5",
  bgCard:       "#ffffff",
  bgSidebar:    "#4A3A2E",
  bgSidebarItem:"rgba(255,255,255,0.08)",
  bgSidebarHover:"rgba(209,190,160,0.18)",
  border:       "#e8e0d5",
  textPrimary:  "#2d1f18",
  textSecondary:"#7a6456",
  textMuted:    "#a89080",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: ${C.bg}; color: ${C.textPrimary}; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: ${C.accent}22; }
  ::-webkit-scrollbar-thumb { background: ${C.secondary}; border-radius: 3px; }
  .playfair { font-family: 'Playfair Display', serif; }

  /* Sidebar */
  .sidebar { background: ${C.dark}; color: #fff; transition: width 0.3s ease; overflow: hidden; }
  .sidebar-item { display:flex; align-items:center; gap:12px; padding:10px 16px; border-radius:10px; cursor:pointer; transition:all 0.2s; color:rgba(255,255,255,0.72); font-size:14px; font-weight:500; white-space:nowrap; }
  .sidebar-item:hover { background:${C.bgSidebarHover}; color:#fff; }
  .sidebar-item.active { background:${C.primary}; color:#fff; }
  .sidebar-icon { width:20px; height:20px; flex-shrink:0; }

  /* Cards */
  .card { background:${C.bgCard}; border-radius:16px; border:1px solid ${C.border}; box-shadow:0 2px 12px rgba(74,58,46,0.06); }
  .card-hover:hover { box-shadow:0 4px 24px rgba(143,65,56,0.12); transform:translateY(-1px); transition:all 0.2s; }

  /* Buttons */
  .btn-primary { background:${C.primary}; color:#fff; border:none; border-radius:10px; padding:10px 20px; font-weight:600; font-size:14px; cursor:pointer; transition:all 0.2s; font-family:inherit; }
  .btn-primary:hover { background:${C.primaryLight}; }
  .btn-secondary { background:${C.accent}; color:${C.dark}; border:none; border-radius:10px; padding:10px 20px; font-weight:600; font-size:14px; cursor:pointer; transition:all 0.2s; font-family:inherit; }
  .btn-secondary:hover { background:#c4ad8a; }
  .btn-ghost { background:transparent; color:${C.secondary}; border:1.5px solid ${C.secondary}; border-radius:10px; padding:9px 19px; font-weight:500; font-size:14px; cursor:pointer; transition:all 0.2s; font-family:inherit; }
  .btn-ghost:hover { background:${C.secondary}22; }

  /* Inputs */
  .input { background:#fff; border:1.5px solid ${C.border}; border-radius:10px; padding:10px 14px; font-size:14px; font-family:inherit; color:${C.textPrimary}; width:100%; outline:none; transition:border 0.2s; }
  .input:focus { border-color:${C.primary}; box-shadow:0 0 0 3px ${C.primary}18; }
  .input::placeholder { color:${C.textMuted}; }

  /* Badges */
  .badge { display:inline-flex; align-items:center; padding:3px 10px; border-radius:20px; font-size:12px; font-weight:600; }
  .badge-primary { background:${C.primary}18; color:${C.primary}; }
  .badge-success { background:#16a34a18; color:#16a34a; }
  .badge-warning { background:#d97706 18; color:#d97706; }
  .badge-danger  { background:#dc2626 18; color:#dc2626; }

  /* Progress */
  .progress-track { background:${C.accent}; border-radius:99px; overflow:hidden; }
  .progress-fill { background:linear-gradient(90deg, ${C.primary}, ${C.secondary}); border-radius:99px; transition:width 0.6s ease; }

  /* Navbar */
  .navbar { background:${C.bgCard}; border-bottom:1px solid ${C.border}; }

  /* Right panel */
  .right-panel { background:${C.bgCard}; border-left:1px solid ${C.border}; }

  /* Tab */
  .tab { padding:8px 16px; border-radius:8px; cursor:pointer; font-size:14px; font-weight:500; color:${C.textSecondary}; border:none; background:transparent; font-family:inherit; transition:all 0.2s; }
  .tab.active { background:${C.primary}; color:#fff; }
  .tab:hover:not(.active) { background:${C.accent}; color:${C.dark}; }

  /* Gauge */
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.6} }
  .pulse { animation: pulse 2s infinite; }
  @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:none} }
  .fade-in { animation: fadeIn 0.4s ease forwards; }

  /* Focus timer ring */
  .timer-ring { transform:rotate(-90deg); }
  .timer-ring circle { transition: stroke-dashoffset 1s linear; }

  /* Chat bubble */
  .bubble-ai { background:${C.accent}; border-radius:0 12px 12px 12px; }
  .bubble-user { background:${C.primary}; color:#fff; border-radius:12px 0 12px 12px; }
`;

// ─── ICONS (inline SVG) ───────────────────────────────────────────
const Icon = ({ name, size = 18, color = "currentColor" }) => {
  const paths = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    planner:   <><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
    focus:     <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></>,
    analytics: <><path d="M3 3v18h18"/><path d="M18 9l-5 5-4-4-3 3"/></>,
    sims:      <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></>,
    ai:        <><path d="M12 2a10 10 0 1 0 10 10H12V2z"/><path d="M21.17 8A10 10 0 0 0 12 2v10z"/></>,
    settings:  <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
    bell:      <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>,
    search:    <><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></>,
    brain:     <><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-1.79-4.03 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24A2.5 2.5 0 0 1 9.5 2z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 1.79-4.03 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24A2.5 2.5 0 0 0 14.5 2z"/></>,
    fire:      <><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></>,
    chevron:   <><path d="m9 18 6-6-6-6"/></>,
    chevronL:  <><path d="m15 18-6-6 6-6"/></>,
    user:      <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    logout:    <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
    play:      <><polygon points="5 3 19 12 5 21 5 3"/></>,
    send:      <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
    plus:      <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    check:     <><polyline points="20 6 9 17 4 12"/></>,
    alert:     <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
    moon:      <><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></>,
    zap:       <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>,
    trending:  <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
    book:      <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>,
    target:    <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
    refresh:   <><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-.41-5.87"/></>,
    layers:    <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
    grid:      <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths[name] || null}
    </svg>
  );
};

// ─── SIDEBAR ─────────────────────────────────────────────────────
const navItems = [
  { id: "dashboard", icon: "dashboard", label: "Dashboard" },
  { id: "planner",   icon: "planner",   label: "Planner" },
  { id: "focus",     icon: "focus",     label: "Focus Mode" },
  { id: "analytics", icon: "analytics", label: "Analytics" },
  { id: "sims",      icon: "sims",      label: "Simulations" },
  { id: "ai",        icon: "ai",        label: "AI Advisor" },
  { id: "settings",  icon: "settings",  label: "Settings" },
];

const Sidebar = ({ collapsed, active, setActive }) => (
  <div className="sidebar" style={{ width: collapsed ? 72 : 240, minHeight: "100vh", display: "flex", flexDirection: "column", padding: "24px 12px" }}>
    {/* Logo */}
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 4px 28px" }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: C.primary, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon name="brain" size={20} color="#fff" />
      </div>
      {!collapsed && <span className="playfair" style={{ fontSize: 18, fontWeight: 700, color: "#fff", letterSpacing: "-0.3px" }}>Neurix</span>}
    </div>

    {/* Nav */}
    <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
      {navItems.map(item => (
        <div key={item.id} className={`sidebar-item${active === item.id ? " active" : ""}`}
          style={{ justifyContent: collapsed ? "center" : "flex-start" }}
          onClick={() => setActive(item.id)}>
          <span className="sidebar-icon"><Icon name={item.icon} size={18} color="currentColor" /></span>
          {!collapsed && <span>{item.label}</span>}
        </div>
      ))}
    </div>

    {/* User */}
    {!collapsed && (
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 16, marginTop: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 4px" }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: `linear-gradient(135deg, ${C.primary}, ${C.secondary})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>AK</span>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>Arjun Kumar</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Premium Plan</div>
          </div>
        </div>
      </div>
    )}
  </div>
);

// ─── NAVBAR ──────────────────────────────────────────────────────
const Navbar = ({ onToggleSidebar }) => (
  <div className="navbar" style={{ height: 64, display: "flex", alignItems: "center", padding: "0 24px", gap: 16, position: "sticky", top: 0, zIndex: 40 }}>
    <button onClick={onToggleSidebar} style={{ background: "none", border: "none", cursor: "pointer", color: C.textSecondary, padding: 4, borderRadius: 8, display: "flex" }}>
      <Icon name="layers" size={20} color="currentColor" />
    </button>

    {/* Search */}
    <div style={{ flex: 1, maxWidth: 420, position: "relative" }}>
      <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>
        <Icon name="search" size={16} color={C.textMuted} />
      </span>
      <input className="input" placeholder="Search tasks, subjects, insights…" style={{ paddingLeft: 38, height: 38, fontSize: 14, background: C.bg }} />
    </div>

    <div style={{ flex: 1 }} />

    {/* Streak */}
    <div style={{ display: "flex", alignItems: "center", gap: 6, background: `${C.primary}15`, padding: "6px 14px", borderRadius: 20 }}>
      <span>🔥</span>
      <span style={{ fontSize: 13, fontWeight: 600, color: C.primary }}>14 Day Streak</span>
    </div>

    {/* Bell */}
    <button style={{ position: "relative", background: "none", border: "none", cursor: "pointer", color: C.textSecondary, padding: 6, borderRadius: 10, display: "flex" }}>
      <Icon name="bell" size={20} color="currentColor" />
      <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, background: C.primary, borderRadius: "50%", border: "2px solid #fff" }} />
    </button>

    {/* Start Session */}
    <button className="btn-primary" style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px" }}>
      <Icon name="play" size={14} color="#fff" />
      <span>Start Focus</span>
    </button>

    {/* Avatar */}
    <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${C.primary}, ${C.secondary})`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
      <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>AK</span>
    </div>
  </div>
);

// ─── RIGHT INSIGHT PANEL ─────────────────────────────────────────
const InsightPanel = () => {
  const insights = [
    { icon: "zap", title: "Peak Focus Window", text: "Your focus peaks between 9–11 AM. Schedule hard tasks then.", color: C.primary },
    { icon: "moon", title: "Sleep Recovery", text: "7.2h avg sleep. Recovery at 84%. Optimal for deep work.", color: "#6366f1" },
    { icon: "trending", title: "Syllabus Progress", text: "At current pace, 83% completion before exam date.", color: "#16a34a" },
    { icon: "alert", title: "Risk Alert", text: "Thermodynamics topic backlogged by 3 days.", color: "#d97706" },
  ];
  return (
    <div className="right-panel" style={{ width: 300, minHeight: "100vh", padding: "24px 16px", display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h3 style={{ fontSize: 13, fontWeight: 700, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 16 }}>AI Insights</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {insights.map((ins, i) => (
            <div key={i} className="card" style={{ padding: "12px 14px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: ins.color + "18", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon name={ins.icon} size={16} color={ins.color} />
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.textPrimary, marginBottom: 3 }}>{ins.title}</div>
                  <div style={{ fontSize: 12, color: C.textSecondary, lineHeight: 1.4 }}>{ins.text}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming session */}
      <div className="card" style={{ padding: 16, background: `linear-gradient(135deg, ${C.primary}12, ${C.secondary}12)`, borderColor: C.primary + "30" }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: C.primary, marginBottom: 8 }}>📅 NEXT SESSION</div>
        <div style={{ fontSize: 14, fontWeight: 600, color: C.textPrimary }}>Physics – Mechanics</div>
        <div style={{ fontSize: 12, color: C.textSecondary, margin: "4px 0 12px" }}>Today, 9:00 AM · 90 mins</div>
        <button className="btn-primary" style={{ width: "100%", padding: "9px", fontSize: 13 }}>Join Now</button>
      </div>

      {/* Motivational */}
      <div style={{ background: C.dark, borderRadius: 14, padding: 16, marginTop: "auto" }}>
        <div style={{ fontSize: 20, marginBottom: 8 }}>✨</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.9)", lineHeight: 1.5, fontStyle: "italic" }}>
          "Consistency beats intensity. You're building something remarkable."
        </div>
      </div>
    </div>
  );
};

// ─── METRIC CARD ─────────────────────────────────────────────────
const MetricCard = ({ title, value, sub, icon, color, trend }) => (
  <div className="card card-hover" style={{ padding: "20px 22px", flex: 1, minWidth: 160 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
      <div style={{ width: 40, height: 40, borderRadius: 12, background: (color || C.primary) + "18", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name={icon} size={18} color={color || C.primary} />
      </div>
      {trend && <span style={{ fontSize: 12, fontWeight: 600, color: trend > 0 ? "#16a34a" : "#dc2626" }}>{trend > 0 ? "↑" : "↓"} {Math.abs(trend)}%</span>}
    </div>
    <div style={{ fontSize: 28, fontWeight: 700, color: C.textPrimary, lineHeight: 1 }}>{value}</div>
    <div style={{ fontSize: 13, color: C.textSecondary, marginTop: 4 }}>{title}</div>
    {sub && <div style={{ fontSize: 11, color: C.textMuted, marginTop: 4 }}>{sub}</div>}
  </div>
);

// ─── PROGRESS BAR ────────────────────────────────────────────────
const ProgressBar = ({ value, max = 100, color, height = 8 }) => (
  <div className="progress-track" style={{ height, width: "100%" }}>
    <div className="progress-fill" style={{ width: `${(value / max) * 100}%`, height: "100%", background: color ? `linear-gradient(90deg, ${color}, ${color}bb)` : undefined }} />
  </div>
);

// ─── BRAIN LOAD GAUGE ────────────────────────────────────────────
const BrainLoadGauge = ({ value }) => {
  const r = 60, cx = 80, cy = 80;
  const circum = Math.PI * r;
  const offset = circum * (1 - value / 100);
  const color = value < 40 ? "#16a34a" : value < 70 ? C.secondary : C.primary;
  const label = value < 40 ? "Low" : value < 70 ? "Optimal" : "Overload";
  return (
    <div style={{ textAlign: "center" }}>
      <svg width={160} height={100} viewBox="0 0 160 100">
        <path d={`M 20 80 A 60 60 0 0 1 140 80`} fill="none" stroke={C.accent} strokeWidth="14" strokeLinecap="round" />
        <path d={`M 20 80 A 60 60 0 0 1 140 80`} fill="none" stroke={color} strokeWidth="14" strokeLinecap="round"
          strokeDasharray={circum} strokeDashoffset={circum * (1 - value / 100)} style={{ transition: "stroke-dashoffset 1s ease" }} />
        <text x="80" y="72" textAnchor="middle" fontSize="22" fontWeight="700" fill={C.textPrimary}>{value}%</text>
        <text x="80" y="88" textAnchor="middle" fontSize="12" fill={color} fontWeight="600">{label}</text>
      </svg>
    </div>
  );
};

// ─── MINI CHART (SVG sparkline) ──────────────────────────────────
const SparkLine = ({ data, color = C.primary, height = 50 }) => {
  const w = 200, h = height;
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min + 1)) * (h - 8);
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts.split(" ").pop().split(",")[0]} cy={pts.split(" ").pop().split(",")[1]} r="4" fill={color} />
    </svg>
  );
};

// ─── PAGES ───────────────────────────────────────────────────────

// DASHBOARD
const DashboardPage = () => {
  const tasks = [
    { subject: "Physics", topic: "Thermodynamics", time: "9:00 – 10:30 AM", done: false, priority: "High" },
    { subject: "Maths", topic: "Integral Calculus", time: "11:00 – 12:00 PM", done: true, priority: "Medium" },
    { subject: "Chemistry", topic: "Organic Reactions", time: "2:00 – 3:30 PM", done: false, priority: "High" },
    { subject: "Biology", topic: "Cell Division", time: "4:00 – 5:00 PM", done: false, priority: "Low" },
  ];
  const [doneStates, setDoneStates] = useState(tasks.map(t => t.done));

  return (
    <div className="fade-in" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="playfair" style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary }}>Good morning, Arjun 👋</h1>
          <p style={{ fontSize: 14, color: C.textSecondary, marginTop: 4 }}>Thursday, 12 March 2026 · Exam in 42 days</p>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn-ghost">View Full Plan</button>
          <button className="btn-primary" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="play" size={14} color="#fff" /> Start Focus Session
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <MetricCard title="Performance Index" value="78" sub="Stable ↑" icon="zap" color={C.primary} trend={5} />
        <MetricCard title="Focus Hours Today" value="3.4h" sub="Goal: 5h" icon="focus" color={C.secondary} trend={12} />
        <MetricCard title="Tasks Completed" value="6/10" sub="60% today" icon="check" color="#16a34a" trend={-8} />
        <MetricCard title="Sleep Score" value="84%" sub="7.2h last night" icon="moon" color="#6366f1" trend={3} />
      </div>

      {/* Middle row */}
      <div style={{ display: "flex", gap: 20 }}>
        {/* Today's Plan */}
        <div className="card" style={{ flex: 2, padding: "22px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary }}>Today's Study Plan</h2>
            <button className="btn-ghost" style={{ padding: "5px 12px", fontSize: 13 }}>Edit Plan</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {tasks.map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 14px", borderRadius: 12, background: doneStates[i] ? C.accent + "40" : C.bg, border: `1px solid ${doneStates[i] ? C.accent : C.border}`, cursor: "pointer" }}
                onClick={() => setDoneStates(s => s.map((v, j) => j === i ? !v : v))}>
                <div style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${doneStates[i] ? C.primary : C.border}`, background: doneStates[i] ? C.primary : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {doneStates[i] && <Icon name="check" size={13} color="#fff" />}
                </div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: doneStates[i] ? C.textMuted : C.textPrimary, textDecoration: doneStates[i] ? "line-through" : "none" }}>
                    {t.subject} · {t.topic}
                  </span>
                  <div style={{ fontSize: 12, color: C.textMuted, marginTop: 2 }}>{t.time}</div>
                </div>
                <span className="badge" style={{ background: t.priority === "High" ? C.primary + "18" : t.priority === "Medium" ? C.secondary + "20" : C.accent, color: t.priority === "High" ? C.primary : t.priority === "Medium" ? C.dark : C.textSecondary, fontSize: 11 }}>{t.priority}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Brain load + Risk */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Brain Load */}
          <div className="card" style={{ padding: "22px 24px", textAlign: "center" }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary, marginBottom: 4 }}>Brain Load Meter</h3>
            <p style={{ fontSize: 12, color: C.textSecondary, marginBottom: 12 }}>Current cognitive load</p>
            <BrainLoadGauge value={62} />
          </div>

          {/* Risk Alert */}
          <div className="card" style={{ padding: "18px 20px", borderColor: C.primary + "40", background: C.primary + "06" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <Icon name="alert" size={18} color={C.primary} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.primary }}>Exam Risk: Medium</div>
                <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 4, lineHeight: 1.5 }}>3 topics at risk of incomplete coverage. Review planner to redistribute tasks.</div>
              </div>
            </div>
          </div>

          {/* Trend */}
          <div className="card" style={{ padding: "18px 20px" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary, marginBottom: 10 }}>Weekly Focus Trend</div>
            <SparkLine data={[2.1, 3.4, 2.8, 4.2, 3.9, 4.7, 3.4]} color={C.primary} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
              <span style={{ fontSize: 11, color: C.textMuted }}>Mon</span>
              <span style={{ fontSize: 11, color: C.textMuted }}>Sun</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subject Progress */}
      <div className="card" style={{ padding: "22px 24px" }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginBottom: 18 }}>Subject Readiness</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { sub: "Physics", prog: 68, color: C.primary },
            { sub: "Mathematics", prog: 82, color: C.secondary },
            { sub: "Chemistry", prog: 54, color: "#d97706" },
            { sub: "Biology", prog: 91, color: "#16a34a" },
          ].map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.textPrimary, width: 100, flexShrink: 0 }}>{s.sub}</span>
              <div style={{ flex: 1 }}><ProgressBar value={s.prog} color={s.color} height={10} /></div>
              <span style={{ fontSize: 13, fontWeight: 700, color: s.color, width: 40, textAlign: "right" }}>{s.prog}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// FOCUS MODE
const FocusModePage = () => {
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState("Pomodoro");
  const total = mode === "Pomodoro" ? 25 * 60 : mode === "Deep Work" ? 90 * 60 : 45 * 60;
  const progress = 1 - seconds / total;
  const r = 110, cx = 140, cy = 140;
  const circum = 2 * Math.PI * r;

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSeconds(s => s > 0 ? s - 1 : 0), 1000);
    return () => clearInterval(t);
  }, [running]);

  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="fade-in" style={{ padding: 32, display: "flex", flexDirection: "column", alignItems: "center", gap: 32, minHeight: "80vh", justifyContent: "center", background: `radial-gradient(ellipse at 50% 30%, ${C.primary}10 0%, transparent 65%)` }}>
      <h1 className="playfair" style={{ fontSize: 30, fontWeight: 700, color: C.textPrimary }}>Focus Mode</h1>
      <p style={{ fontSize: 14, color: C.textSecondary, marginTop: -24 }}>Physics · Thermodynamics Chapter 3</p>

      {/* Mode tabs */}
      <div style={{ display: "flex", gap: 8, background: C.accent + "50", padding: 4, borderRadius: 12 }}>
        {["Pomodoro", "Deep Work", "Custom"].map(m => (
          <button key={m} className={`tab${mode === m ? " active" : ""}`}
            onClick={() => { setMode(m); setRunning(false); setSeconds(m === "Pomodoro" ? 25 * 60 : m === "Deep Work" ? 90 * 60 : 45 * 60); }}>
            {m}
          </button>
        ))}
      </div>

      {/* Timer ring */}
      <div style={{ position: "relative" }}>
        <svg width={280} height={280} viewBox="0 0 280 280">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.accent} strokeWidth="12" />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.primary} strokeWidth="12" strokeLinecap="round"
            strokeDasharray={circum} strokeDashoffset={circum * (1 - progress)}
            style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%", transition: "stroke-dashoffset 1s linear" }} />
          <text x={cx} y={cy - 14} textAnchor="middle" fontSize="46" fontWeight="700" fill={C.textPrimary} fontFamily="'DM Sans', sans-serif">
            {fmt(seconds)}
          </text>
          <text x={cx} y={cy + 18} textAnchor="middle" fontSize="15" fill={C.textSecondary} fontFamily="'DM Sans', sans-serif">
            {running ? "Stay focused…" : "Ready to begin"}
          </text>
          <text x={cx} y={cy + 40} textAnchor="middle" fontSize="12" fill={C.primary} fontFamily="'DM Sans', sans-serif" fontWeight="600">
            {mode}
          </text>
        </svg>
      </div>

      {/* Controls */}
      <div style={{ display: "flex", gap: 16 }}>
        <button className="btn-ghost" onClick={() => { setRunning(false); setSeconds(total); }}>Reset</button>
        <button className="btn-primary" style={{ minWidth: 140, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
          onClick={() => setRunning(r => !r)}>
          {running ? "⏸ Pause" : <><Icon name="play" size={16} color="#fff" />Start Session</>}
        </button>
      </div>

      {/* Flow state */}
      <div className="card" style={{ padding: "16px 24px", display: "flex", gap: 20, maxWidth: 560, width: "100%" }}>
        <div style={{ textAlign: "center", flex: 1 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: C.primary }}>3</div>
          <div style={{ fontSize: 12, color: C.textSecondary }}>Sessions Done</div>
        </div>
        <div style={{ width: 1, background: C.border }} />
        <div style={{ textAlign: "center", flex: 1 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: C.secondary }}>87%</div>
          <div style={{ fontSize: 12, color: C.textSecondary }}>Flow Score</div>
        </div>
        <div style={{ width: 1, background: C.border }} />
        <div style={{ textAlign: "center", flex: 1 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#16a34a" }}>2:15</div>
          <div style={{ fontSize: 12, color: C.textSecondary }}>Break in</div>
        </div>
      </div>
    </div>
  );
};

// AI ADVISOR
const AiAdvisorPage = () => {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hi Arjun! I've analyzed your last 7 days. If you maintain current pace, you'll complete 83% of your syllabus before the exam. Want recommendations?" },
    { role: "user", text: "Yes, tell me what to prioritize this week." },
    { role: "ai", text: "Based on your backlog and exam proximity, prioritize: (1) Thermodynamics – 3 sessions, (2) Organic Chemistry reactions – 2 sessions, (3) Integration practice – daily 30 min. Your sleep data shows optimal absorption at 9–11 AM." },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  const send = () => {
    if (!input.trim()) return;
    setMessages(m => [...m, { role: "user", text: input }, { role: "ai", text: "Great question! Analyzing your study patterns and cognitive load data… I recommend a 2-hour deep work session on that topic tomorrow at 9 AM, when your brain load is typically at 45% – ideal for complex learning." }]);
    setInput("");
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  return (
    <div className="fade-in" style={{ padding: 28, display: "flex", flexDirection: "column", height: "calc(100vh - 64px)" }}>
      <div style={{ marginBottom: 20 }}>
        <h1 className="playfair" style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary }}>AI Advisor</h1>
        <p style={{ fontSize: 14, color: C.textSecondary, marginTop: 4 }}>Powered by your study performance, sleep trends & brain load data</p>
      </div>

      {/* Chat area */}
      <div className="card" style={{ flex: 1, padding: 20, overflowY: "auto", display: "flex", flexDirection: "column", gap: 16, marginBottom: 16 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
            {m.role === "ai" && (
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.primary, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon name="brain" size={18} color="#fff" />
              </div>
            )}
            <div className={m.role === "ai" ? "bubble-ai" : "bubble-user"} style={{ maxWidth: "72%", padding: "12px 16px", fontSize: 14, lineHeight: 1.6, color: m.role === "user" ? "#fff" : C.textPrimary }}>
              {m.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
        {["What should I study tomorrow?", "How is my exam readiness?", "Optimize my sleep schedule"].map((s, i) => (
          <button key={i} className="badge badge-primary" style={{ cursor: "pointer", padding: "6px 14px", fontSize: 12, border: `1px solid ${C.primary}30` }} onClick={() => setInput(s)}>{s}</button>
        ))}
      </div>

      {/* Input */}
      <div style={{ display: "flex", gap: 12 }}>
        <input className="input" value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Ask your AI advisor anything…" style={{ flex: 1 }} />
        <button className="btn-primary" onClick={send} style={{ width: 48, height: 44, padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="send" size={18} color="#fff" />
        </button>
      </div>
    </div>
  );
};

// ANALYTICS
const AnalyticsPage = () => {
  const brainData = [45, 62, 58, 71, 66, 54, 48, 62, 73, 59, 52, 68, 62, 55];
  const focusHours = [2.1, 3.4, 2.8, 4.2, 3.9, 4.7, 3.4, 4.1, 3.8, 5.2, 4.4, 3.9, 4.6, 3.7];

  return (
    <div className="fade-in" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h1 className="playfair" style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary }}>Neuro Analytics</h1>
        <p style={{ fontSize: 14, color: C.textSecondary, marginTop: 4 }}>14-day performance overview</p>
      </div>

      {/* Top metrics */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <MetricCard title="Avg. Focus Hours" value="3.9h" sub="Per day" icon="focus" color={C.primary} trend={14} />
        <MetricCard title="Tasks Completed" value="87%" sub="Completion rate" icon="check" color={C.secondary} trend={6} />
        <MetricCard title="Brain Load Avg" value="61%" sub="Optimal range" icon="brain" color="#6366f1" trend={-3} />
        <MetricCard title="Sleep Consistency" value="84%" sub="7.1h avg" icon="moon" color="#16a34a" trend={8} />
      </div>

      {/* Charts */}
      <div style={{ display: "flex", gap: 20 }}>
        <div className="card" style={{ flex: 1, padding: "22px 24px" }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary, marginBottom: 16 }}>Brain Load Trend (14 days)</h3>
          <div style={{ height: 80 }}>
            <SparkLine data={brainData} color={C.primary} height={70} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            <span style={{ fontSize: 11, color: C.textMuted }}>Mar 1</span>
            <span style={{ fontSize: 11, color: C.textMuted }}>Mar 14</span>
          </div>
          <div style={{ marginTop: 12, display: "flex", gap: 16 }}>
            <div><div style={{ fontSize: 18, fontWeight: 700, color: C.primary }}>62%</div><div style={{ fontSize: 11, color: C.textMuted }}>Current</div></div>
            <div><div style={{ fontSize: 18, fontWeight: 700, color: C.secondary }}>58%</div><div style={{ fontSize: 11, color: C.textMuted }}>Average</div></div>
          </div>
        </div>

        <div className="card" style={{ flex: 1, padding: "22px 24px" }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary, marginBottom: 16 }}>Daily Focus Hours</h3>
          <div style={{ height: 80 }}>
            <SparkLine data={focusHours} color={C.secondary} height={70} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            <span style={{ fontSize: 11, color: C.textMuted }}>Mar 1</span>
            <span style={{ fontSize: 11, color: C.textMuted }}>Mar 14</span>
          </div>
          <div style={{ marginTop: 12, display: "flex", gap: 16 }}>
            <div><div style={{ fontSize: 18, fontWeight: 700, color: C.secondary }}>3.7h</div><div style={{ fontSize: 11, color: C.textMuted }}>Today</div></div>
            <div><div style={{ fontSize: 18, fontWeight: 700, color: C.primary }}>3.9h</div><div style={{ fontSize: 11, color: C.textMuted }}>Average</div></div>
          </div>
        </div>

        <div className="card" style={{ flex: 1, padding: "22px 24px" }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary, marginBottom: 16 }}>Peak Focus Hours</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
            {[
              { time: "9–10 AM", score: 92 },
              { time: "10–11 AM", score: 88 },
              { time: "2–3 PM", score: 64 },
              { time: "7–8 PM", score: 71 },
            ].map((h, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 12, color: C.textSecondary, width: 72 }}>{h.time}</span>
                <div style={{ flex: 1 }}><ProgressBar value={h.score} color={h.score > 80 ? C.primary : C.secondary} height={8} /></div>
                <span style={{ fontSize: 12, fontWeight: 700, color: C.textPrimary, width: 34, textAlign: "right" }}>{h.score}%</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, padding: "10px 12px", borderRadius: 10, background: C.primary + "10", fontSize: 12, color: C.primary, fontWeight: 600 }}>
            🎯 Peak: 9–11 AM daily
          </div>
        </div>
      </div>

      {/* Subject breakdown */}
      <div className="card" style={{ padding: "22px 24px" }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginBottom: 18 }}>Subject Performance Breakdown</h2>
        <div style={{ display: "flex", gap: 20 }}>
          {[
            { sub: "Physics", tasks: 28, done: 19, score: 68, color: C.primary },
            { sub: "Maths", tasks: 32, done: 26, score: 81, color: C.secondary },
            { sub: "Chemistry", tasks: 24, done: 13, score: 54, color: "#d97706" },
            { sub: "Biology", tasks: 18, done: 16, score: 89, color: "#16a34a" },
          ].map((s, i) => (
            <div key={i} className="card" style={{ flex: 1, padding: "16px 18px", background: s.color + "08", borderColor: s.color + "30" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary, marginBottom: 8 }}>{s.sub}</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: s.color }}>{s.score}%</div>
              <div style={{ fontSize: 12, color: C.textSecondary, margin: "4px 0 10px" }}>{s.done}/{s.tasks} tasks done</div>
              <ProgressBar value={s.score} color={s.color} height={6} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// EXAM SIMULATOR
const ExamSimulatorPage = () => {
  const [studyH, setStudyH] = useState(5);
  const [sleepH, setSleepH] = useState(7);
  const [focusPct, setFocusPct] = useState(70);
  const readiness = Math.min(99, Math.round((studyH * 8 + sleepH * 4 + focusPct * 0.3)));

  return (
    <div className="fade-in" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h1 className="playfair" style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary }}>Exam Readiness Simulator</h1>
        <p style={{ fontSize: 14, color: C.textSecondary, marginTop: 4 }}>Adjust variables to see your projected exam performance</p>
      </div>

      <div style={{ display: "flex", gap: 24 }}>
        {/* Controls */}
        <div className="card" style={{ flex: 1, padding: "28px 28px", display: "flex", flexDirection: "column", gap: 28 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary }}>Adjust Variables</h3>

          {[
            { label: "Daily Study Hours", value: studyH, set: setStudyH, min: 1, max: 12, unit: "h/day", icon: "book" },
            { label: "Sleep Duration", value: sleepH, set: setSleepH, min: 4, max: 10, unit: "hrs", icon: "moon" },
            { label: "Focus Intensity", value: focusPct, set: setFocusPct, min: 10, max: 100, unit: "%", icon: "zap" },
          ].map((ctrl, i) => (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Icon name={ctrl.icon} size={16} color={C.primary} />
                  <span style={{ fontSize: 14, fontWeight: 600, color: C.textPrimary }}>{ctrl.label}</span>
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color: C.primary }}>{ctrl.value}{ctrl.unit}</span>
              </div>
              <input type="range" min={ctrl.min} max={ctrl.max} value={ctrl.value}
                onChange={e => ctrl.set(Number(e.target.value))}
                style={{ width: "100%", accentColor: C.primary, height: 6, cursor: "pointer" }} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                <span style={{ fontSize: 11, color: C.textMuted }}>{ctrl.min}{ctrl.unit}</span>
                <span style={{ fontSize: 11, color: C.textMuted }}>{ctrl.max}{ctrl.unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Result */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Big readiness */}
          <div className="card" style={{ padding: "32px 28px", textAlign: "center", background: `linear-gradient(135deg, ${C.primary}0a, ${C.secondary}12)`, borderColor: C.primary + "25" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 16 }}>Projected Readiness</div>
            <div style={{ position: "relative", display: "inline-block" }}>
              <svg width={180} height={180}>
                <circle cx={90} cy={90} r={76} fill="none" stroke={C.accent} strokeWidth="14" />
                <circle cx={90} cy={90} r={76} fill="none" stroke={C.primary} strokeWidth="14" strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 76} strokeDashoffset={2 * Math.PI * 76 * (1 - readiness / 100)}
                  style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%", transition: "stroke-dashoffset 0.8s ease" }} />
                <text x={90} y={84} textAnchor="middle" fontSize="40" fontWeight="700" fill={C.textPrimary} fontFamily="'DM Sans',sans-serif">{readiness}%</text>
                <text x={90} y={106} textAnchor="middle" fontSize="13" fill={C.secondary} fontFamily="'DM Sans',sans-serif" fontWeight="600">
                  {readiness >= 80 ? "Well Prepared" : readiness >= 60 ? "Moderate Risk" : "High Risk"}
                </text>
              </svg>
            </div>
            <div style={{ marginTop: 12, fontSize: 14, color: C.textSecondary }}>
              Based on {studyH}h/day study · {sleepH}h sleep · {focusPct}% focus
            </div>
          </div>

          {/* Sub predictions */}
          <div className="card" style={{ padding: "20px 22px" }}>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary, marginBottom: 14 }}>Subject Completion Forecast</h4>
            {[
              { sub: "Physics", pct: Math.min(99, readiness - 8) },
              { sub: "Maths", pct: Math.min(99, readiness + 4) },
              { sub: "Chemistry", pct: Math.min(99, readiness - 14) },
              { sub: "Biology", pct: Math.min(99, readiness + 9) },
            ].map((s, i) => (
              <div key={i} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary }}>{s.sub}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: s.pct >= 75 ? "#16a34a" : s.pct >= 55 ? C.secondary : C.primary }}>{Math.max(0, s.pct)}%</span>
                </div>
                <ProgressBar value={Math.max(0, s.pct)} color={s.pct >= 75 ? "#16a34a" : s.pct >= 55 ? C.secondary : C.primary} height={7} />
              </div>
            ))}
          </div>

          <button className="btn-primary" style={{ padding: "14px", fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <Icon name="refresh" size={16} color="#fff" /> Generate Optimized Plan
          </button>
        </div>
      </div>
    </div>
  );
};

// SETTINGS
const SettingsPage = () => {
  const [toggles, setToggles] = useState({ sms: true, email: false, focus: true, weekly: true });
  const toggle = k => setToggles(t => ({ ...t, [k]: !t[k] }));
  const Switch = ({ on, onClick }) => (
    <div onClick={onClick} style={{ width: 44, height: 24, borderRadius: 12, background: on ? C.primary : C.accent, cursor: "pointer", position: "relative", transition: "background 0.3s", flexShrink: 0 }}>
      <div style={{ position: "absolute", top: 3, left: on ? 23 : 3, width: 18, height: 18, borderRadius: "50%", background: "#fff", transition: "left 0.3s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
    </div>
  );

  return (
    <div className="fade-in" style={{ padding: 28, maxWidth: 720 }}>
      <h1 className="playfair" style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary, marginBottom: 24 }}>Settings</h1>

      {/* Profile */}
      <div className="card" style={{ padding: "24px 28px", marginBottom: 20 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginBottom: 20 }}>Profile</h2>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 24 }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", background: `linear-gradient(135deg, ${C.primary}, ${C.secondary})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>AK</span>
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: C.textPrimary }}>Arjun Kumar</div>
            <div style={{ fontSize: 13, color: C.textSecondary, marginTop: 2 }}>arjun@example.com · Premium Plan</div>
            <button className="btn-ghost" style={{ marginTop: 10, padding: "5px 14px", fontSize: 12 }}>Change Photo</button>
          </div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 6 }}>Full Name</label>
            <input className="input" defaultValue="Arjun Kumar" />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 6 }}>Email</label>
            <input className="input" defaultValue="arjun@example.com" />
          </div>
        </div>
        <button className="btn-primary" style={{ marginTop: 16 }}>Save Changes</button>
      </div>

      {/* Notifications */}
      <div className="card" style={{ padding: "24px 28px", marginBottom: 20 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginBottom: 20 }}>Notifications</h2>
        {[
          { key: "sms", label: "SMS Reminders", desc: "Receive study session reminders via SMS" },
          { key: "email", label: "Email Alerts", desc: "Daily digest and performance reports" },
          { key: "focus", label: "Focus Notifications", desc: "Break reminders and flow state alerts" },
          { key: "weekly", label: "Weekly Reports", desc: "Performance summary every Sunday" },
        ].map(n => (
          <div key={n.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${C.border}` }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.textPrimary }}>{n.label}</div>
              <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 2 }}>{n.desc}</div>
            </div>
            <Switch on={toggles[n.key]} onClick={() => toggle(n.key)} />
          </div>
        ))}
      </div>

      {/* Theme */}
      <div className="card" style={{ padding: "24px 28px" }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginBottom: 16 }}>Colour Palette</h2>
        <div style={{ display: "flex", gap: 12 }}>
          {[
            { name: "Terracotta", colors: ["#8F4138", "#B28A67", "#D1BEA0", "#4A3A2E"], active: true },
            { name: "Ocean", colors: ["#1e40af", "#3b82f6", "#bfdbfe", "#1e3a5f"], active: false },
            { name: "Forest", colors: ["#166534", "#22c55e", "#bbf7d0", "#14532d"], active: false },
          ].map((theme, i) => (
            <div key={i} style={{ padding: "12px 16px", borderRadius: 12, border: `2px solid ${theme.active ? C.primary : C.border}`, cursor: "pointer", minWidth: 130 }}>
              <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
                {theme.colors.map((c, j) => <div key={j} style={{ width: 18, height: 18, borderRadius: 4, background: c }} />)}
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: theme.active ? C.primary : C.textSecondary }}>{theme.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// PLANNER
const PlannerPage = () => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const slots = [
    { day: 0, task: "Physics", duration: 90, color: C.primary },
    { day: 0, task: "Maths", duration: 60, color: C.secondary },
    { day: 1, task: "Chemistry", duration: 120, color: "#d97706" },
    { day: 2, task: "Biology", duration: 60, color: "#16a34a" },
    { day: 2, task: "Physics", duration: 90, color: C.primary },
    { day: 3, task: "Maths", duration: 90, color: C.secondary },
    { day: 4, task: "Revision", duration: 120, color: "#6366f1" },
    { day: 5, task: "Mock Test", duration: 180, color: C.primary },
  ];

  return (
    <div className="fade-in" style={{ padding: 28 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 className="playfair" style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary }}>AI Study Planner</h1>
          <p style={{ fontSize: 14, color: C.textSecondary, marginTop: 4 }}>Week of March 10 – 16, 2026</p>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn-ghost" style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Icon name="refresh" size={14} color={C.secondary} /> Regenerate Plan
          </button>
          <button className="btn-primary" style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Icon name="plus" size={14} color="#fff" /> Add Task
          </button>
        </div>
      </div>

      {/* Weekly calendar */}
      <div className="card" style={{ padding: "20px 24px", marginBottom: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 12 }}>
          {days.map((d, i) => {
            const daySlots = slots.filter(s => s.day === i);
            return (
              <div key={d}>
                <div style={{ fontSize: 12, fontWeight: 700, color: i === 3 ? C.primary : C.textMuted, textAlign: "center", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.5px" }}>{d}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: i === 3 ? C.primary : C.textSecondary, textAlign: "center", marginBottom: 10 }}>{10 + i}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, minHeight: 80 }}>
                  {daySlots.map((s, j) => (
                    <div key={j} style={{ background: s.color + "20", borderLeft: `3px solid ${s.color}`, borderRadius: "0 8px 8px 0", padding: "6px 8px" }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: s.color }}>{s.task}</div>
                      <div style={{ fontSize: 10, color: C.textMuted }}>{s.duration}m</div>
                    </div>
                  ))}
                  {daySlots.length === 0 && (
                    <div style={{ textAlign: "center", paddingTop: 12, fontSize: 11, color: C.textMuted }}>Rest</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Priority queue */}
      <div style={{ display: "flex", gap: 20 }}>
        <div className="card" style={{ flex: 2, padding: "22px 24px" }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginBottom: 16 }}>Priority Task Queue</h3>
          {[
            { task: "Thermodynamics – Laws & Applications", sub: "Physics", priority: 95, due: "Today" },
            { task: "Organic Reaction Mechanisms", sub: "Chemistry", priority: 88, due: "Tomorrow" },
            { task: "Integration by Parts", sub: "Maths", priority: 74, due: "Mar 14" },
            { task: "Mitosis vs Meiosis", sub: "Biology", priority: 61, due: "Mar 15" },
          ].map((t, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: i < 3 ? `1px solid ${C.border}` : "none" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: C.primary + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: C.primary, flexShrink: 0 }}>
                {i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.textPrimary }}>{t.task}</div>
                <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 2 }}>{t.sub} · Due {t.due}</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: t.priority >= 85 ? C.primary : t.priority >= 70 ? C.secondary : "#16a34a" }}>{t.priority}%</div>
                <div style={{ fontSize: 10, color: C.textMuted }}>Priority</div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Recommendations */}
        <div className="card" style={{ flex: 1, padding: "22px 24px" }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginBottom: 16 }}>AI Recommendations</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { icon: "zap", text: "Schedule Thermodynamics during your 9–11 AM peak window for 40% better retention.", color: C.primary },
              { icon: "moon", text: "Add a 15-minute review before sleep – improves long-term memory consolidation.", color: "#6366f1" },
              { icon: "alert", text: "Chemistry backlog detected. Suggest adding 1 extra session this weekend.", color: "#d97706" },
            ].map((r, i) => (
              <div key={i} style={{ padding: "12px 14px", borderRadius: 12, background: r.color + "0d", borderLeft: `3px solid ${r.color}` }}>
                <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <Icon name={r.icon} size={14} color={r.color} />
                  <span style={{ fontSize: 12, color: C.textSecondary, lineHeight: 1.5 }}>{r.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// LANDING PAGE
const LandingPage = ({ onEnterApp }) => (
  <div style={{ minHeight: "100vh", background: C.dark, color: "#fff" }}>
    {/* Nav */}
    <div style={{ padding: "20px 48px", display: "flex", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: C.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="brain" size={20} color="#fff" />
        </div>
        <span className="playfair" style={{ fontSize: 20, fontWeight: 700 }}>Neurix</span>
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
        {["Features", "How It Works", "Pricing"].map(l => (
          <a key={l} href="#" style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>{l}</a>
        ))}
        <button className="btn-ghost" style={{ color: "rgba(255,255,255,0.8)", borderColor: "rgba(255,255,255,0.25)" }}>Log In</button>
        <button className="btn-primary" onClick={onEnterApp}>Get Started</button>
      </div>
    </div>

    {/* Hero */}
    <div style={{ textAlign: "center", padding: "100px 48px 80px", background: `radial-gradient(ellipse at 50% 0%, ${C.primary}35 0%, transparent 60%)` }}>
      <div className="badge badge-primary" style={{ display: "inline-flex", marginBottom: 24, background: C.primary + "30", color: C.accent, border: `1px solid ${C.primary}50` }}>
        🧠 AI-Powered Cognitive Learning
      </div>
      <h1 className="playfair" style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.15, marginBottom: 24, maxWidth: 700, margin: "0 auto 24px" }}>
        Optimize Your Brain.<br />Master Your Studies.
      </h1>
      <p style={{ fontSize: 18, color: "rgba(255,255,255,0.65)", maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.7 }}>
        Neurix uses adaptive AI to build personalized study plans based on your cognitive patterns, sleep data, and exam timeline.
      </p>
      <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
        <button className="btn-primary" style={{ padding: "14px 32px", fontSize: 16 }} onClick={onEnterApp}>Start Free Trial</button>
        <button className="btn-ghost" style={{ padding: "14px 32px", fontSize: 16, color: "rgba(255,255,255,0.8)", borderColor: "rgba(255,255,255,0.25)" }}>Watch Demo</button>
      </div>
    </div>

    {/* Features */}
    <div style={{ padding: "60px 48px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, maxWidth: 1100, margin: "0 auto" }}>
      {[
        { icon: "target", title: "Adaptive Planner", text: "AI reshapes your study plan in real-time based on performance and cognitive load." },
        { icon: "brain", title: "Brain Load Tracking", text: "Monitor your cognitive capacity to prevent burnout and optimize learning." },
        { icon: "trending", title: "Exam Readiness", text: "Predictive analytics show your real-time probability of exam success." },
        { icon: "zap", title: "Focus Intelligence", text: "Identify your peak focus windows and eliminate decision fatigue." },
      ].map((f, i) => (
        <div key={i} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: 24, border: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: C.primary + "30", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
            <Icon name={f.icon} size={20} color={C.accent} />
          </div>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>{f.text}</p>
        </div>
      ))}
    </div>

    {/* CTA */}
    <div style={{ textAlign: "center", padding: "60px 48px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
      <h2 className="playfair" style={{ fontSize: 36, fontWeight: 700, marginBottom: 16 }}>Ready to transform how you study?</h2>
      <button className="btn-primary" style={{ padding: "16px 48px", fontSize: 16 }} onClick={onEnterApp}>Enter Dashboard →</button>
    </div>
  </div>
);

// ─── APP SHELL ───────────────────────────────────────────────────
const PAGES = {
  dashboard: DashboardPage,
  planner: PlannerPage,
  focus: FocusModePage,
  analytics: AnalyticsPage,
  sims: ExamSimulatorPage,
  ai: AiAdvisorPage,
  settings: SettingsPage,
};

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const PageComponent = PAGES[activePage] || DashboardPage;
  const showInsightPanel = activePage !== "focus" && activePage !== "ai";

  return (
    <>
      <style>{css}</style>
      {showLanding ? (
        <LandingPage onEnterApp={() => setShowLanding(false)} />
      ) : (
        <div style={{ display: "flex", minHeight: "100vh" }}>
          <Sidebar collapsed={sidebarCollapsed} active={activePage} setActive={setActivePage} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
            <Navbar onToggleSidebar={() => setSidebarCollapsed(c => !c)} />
            <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
              <div style={{ flex: 1, overflowY: "auto" }}>
                <PageComponent />
              </div>
              {showInsightPanel && <InsightPanel />}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
