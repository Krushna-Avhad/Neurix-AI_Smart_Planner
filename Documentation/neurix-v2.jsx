import { useState, useEffect, useRef, useCallback } from "react";

// ═══════════════════════════════════════════════════════
// COLOUR PALETTE
// ═══════════════════════════════════════════════════════
const C = {
  primary:      "#8F4138",
  primaryLight: "#a8524a",
  primaryDark:  "#6d2f28",
  secondary:    "#B28A67",
  accent:       "#D1BEA0",
  dark:         "#4A3A2E",
  bg:           "#faf8f5",
  bgCard:       "#ffffff",
  border:       "#e8e0d5",
  textPrimary:  "#2d1f18",
  textSecondary:"#7a6456",
  textMuted:    "#a89080",
  success:      "#16a34a",
  warning:      "#d97706",
  info:         "#6366f1",
};

// ═══════════════════════════════════════════════════════
// GLOBAL CSS
// ═══════════════════════════════════════════════════════
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  html{scroll-behavior:smooth;}
  body{font-family:'DM Sans',sans-serif;background:${C.bg};color:${C.textPrimary};overflow-x:hidden;}
  ::-webkit-scrollbar{width:5px;}
  ::-webkit-scrollbar-track{background:transparent;}
  ::-webkit-scrollbar-thumb{background:${C.secondary}55;border-radius:3px;}
  .pf{font-family:'Playfair Display',serif;}
  input[type=range]{-webkit-appearance:none;width:100%;height:6px;border-radius:3px;background:${C.accent};outline:none;cursor:pointer;}
  input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:${C.primary};cursor:pointer;border:2px solid #fff;box-shadow:0 1px 4px rgba(143,65,56,0.4);}
  @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  @keyframes slideDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes notifSlide{from{transform:translateX(120%);opacity:0}to{transform:translateX(0);opacity:1}}
  @keyframes notifLeave{from{transform:translateX(0);opacity:1}to{transform:translateX(120%);opacity:0}}
  .fade-up{animation:fadeUp 0.4s ease forwards;}
  .fade-in{animation:fadeIn 0.3s ease forwards;}
  .slide-down{animation:slideDown 0.25s ease forwards;}
  /* Sidebar */
  .sidebar{background:${C.dark};transition:width 0.3s cubic-bezier(.4,0,.2,1);overflow:hidden;flex-shrink:0;}
  .sidebar-item{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:10px;cursor:pointer;transition:all 0.2s;color:rgba(255,255,255,0.65);font-size:13.5px;font-weight:500;white-space:nowrap;margin-bottom:2px;}
  .sidebar-item:hover{background:rgba(209,190,160,0.14);color:#fff;}
  .sidebar-item.active{background:${C.primary};color:#fff;}
  /* Cards */
  .card{background:${C.bgCard};border-radius:16px;border:1px solid ${C.border};box-shadow:0 1px 6px rgba(74,58,46,0.05);}
  .card-hover{transition:box-shadow 0.2s,transform 0.2s;cursor:pointer;}
  .card-hover:hover{box-shadow:0 6px 24px rgba(143,65,56,0.11);transform:translateY(-2px);}
  /* Buttons */
  .btn{border:none;border-radius:10px;padding:10px 20px;font-weight:600;font-size:13.5px;cursor:pointer;transition:all 0.18s;font-family:inherit;display:inline-flex;align-items:center;gap:7px;}
  .btn-primary{background:${C.primary};color:#fff;}
  .btn-primary:hover{background:${C.primaryLight};box-shadow:0 3px 12px ${C.primary}40;}
  .btn-secondary{background:${C.accent};color:${C.dark};}
  .btn-secondary:hover{background:#c4ad8a;}
  .btn-ghost{background:transparent;color:${C.secondary};border:1.5px solid ${C.secondary}44;}
  .btn-ghost:hover{background:${C.secondary}16;border-color:${C.secondary};}
  .btn-dark{background:${C.dark};color:#fff;}
  .btn-dark:hover{background:#3a2d24;}
  .btn-sm{padding:7px 14px;font-size:12.5px;}
  /* Inputs */
  .inp{background:#fff;border:1.5px solid ${C.border};border-radius:10px;padding:10px 14px;font-size:14px;font-family:inherit;color:${C.textPrimary};width:100%;outline:none;transition:border 0.2s;}
  .inp:focus{border-color:${C.primary};box-shadow:0 0 0 3px ${C.primary}18;}
  .inp::placeholder{color:${C.textMuted};}
  /* Badge */
  .badge{display:inline-flex;align-items:center;padding:3px 10px;border-radius:20px;font-size:11.5px;font-weight:600;}
  /* Progress */
  .prog-track{border-radius:99px;overflow:hidden;background:${C.accent}55;}
  .prog-fill{border-radius:99px;transition:width 0.8s cubic-bezier(.4,0,.2,1);}
  /* Dropdown */
  .dropdown{position:absolute;background:#fff;border:1px solid ${C.border};border-radius:14px;box-shadow:0 8px 32px rgba(74,58,46,0.14);z-index:200;min-width:200px;}
  .dd-item{padding:10px 16px;font-size:13.5px;cursor:pointer;transition:background 0.15s;color:${C.textPrimary};display:flex;align-items:center;gap:9px;}
  .dd-item:hover{background:${C.accent}40;}
  .dd-item:first-child{border-radius:14px 14px 0 0;}
  .dd-item:last-child{border-radius:0 0 14px 14px;}
  /* Push notification */
  .push-notif{position:fixed;top:80px;right:24px;z-index:1000;min-width:320px;max-width:380px;background:#fff;border-radius:16px;border:1px solid ${C.border};box-shadow:0 8px 32px rgba(74,58,46,0.18);padding:16px 18px;}
  .push-notif.enter{animation:notifSlide 0.4s cubic-bezier(.4,0,.2,1) forwards;}
  .push-notif.leave{animation:notifLeave 0.35s ease forwards;}
  /* Search results */
  .search-results{position:absolute;top:calc(100% + 6px);left:0;right:0;background:#fff;border:1px solid ${C.border};border-radius:14px;box-shadow:0 8px 28px rgba(74,58,46,0.13);z-index:300;max-height:360px;overflow-y:auto;}
  .search-item{padding:11px 16px;cursor:pointer;display:flex;align-items:center;gap:10px;border-bottom:1px solid ${C.border};transition:background 0.15s;}
  .search-item:last-child{border-bottom:none;}
  .search-item:hover{background:${C.accent}30;}
  /* Modal overlay */
  .modal-overlay{position:fixed;inset:0;background:rgba(74,58,46,0.45);z-index:500;display:flex;align-items:center;justify-content:center;animation:fadeIn 0.2s ease;}
  .modal-box{background:#fff;border-radius:20px;padding:32px;min-width:480px;max-width:560px;width:90%;box-shadow:0 16px 48px rgba(74,58,46,0.22);animation:fadeUp 0.3s ease;}
  /* Navbar */
  .navbar{background:${C.bgCard};border-bottom:1px solid ${C.border};position:sticky;top:0;z-index:100;}
  /* Landing sections */
  .landing-nav{background:rgba(74,58,46,0.95);backdrop-filter:blur(12px);position:fixed;top:0;left:0;right:0;z-index:200;border-bottom:1px solid rgba(255,255,255,0.08);}
  .lnav-link{color:rgba(255,255,255,0.72);text-decoration:none;font-size:14px;font-weight:500;cursor:pointer;transition:color 0.2s;padding:4px 0;}
  .lnav-link:hover{color:#fff;}
  /* Tab */
  .tab-btn{padding:8px 18px;border-radius:9px;border:none;font-family:inherit;font-size:13.5px;font-weight:500;cursor:pointer;transition:all 0.2s;background:transparent;color:${C.textSecondary};}
  .tab-btn.active{background:${C.primary};color:#fff;}
  .tab-btn:not(.active):hover{background:${C.accent};color:${C.dark};}
  /* Tooltips / misc */
  .section-label{font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:${C.textMuted};}
  .divider{height:1px;background:${C.border};width:100%;}
  .auth-card{background:#fff;border-radius:24px;box-shadow:0 8px 40px rgba(74,58,46,0.13);border:1px solid ${C.border};padding:48px 44px;}
  .otp-input{width:50px;height:56px;text-align:center;font-size:22px;font-weight:700;border-radius:12px;border:2px solid ${C.border};font-family:inherit;outline:none;transition:border 0.2s;color:${C.textPrimary};}
  .otp-input:focus{border-color:${C.primary};box-shadow:0 0 0 3px ${C.primary}18;}
  .otp-input.filled{border-color:${C.primary};background:${C.primary}0a;}
`;

// ═══════════════════════════════════════════════════════
// ICONS
// ═══════════════════════════════════════════════════════
const ICON_PATHS = {
  dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
  planner:   <><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
  focus:     <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></>,
  analytics: <><path d="M3 3v18h18"/><path d="M18 9l-5 5-4-4-3 3"/></>,
  sims:      <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
  ai:        <><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-1.79-4.03 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24A2.5 2.5 0 0 1 9.5 2z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 1.79-4.03 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24A2.5 2.5 0 0 0 14.5 2z"/></>,
  settings:  <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
  bell:      <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>,
  search:    <><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></>,
  brain:     <><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-1.79-4.03 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24A2.5 2.5 0 0 1 9.5 2z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 1.79-4.03 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24A2.5 2.5 0 0 0 14.5 2z"/></>,
  fire:      <><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></>,
  user:      <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
  logout:    <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
  play:      <><polygon points="5 3 19 12 5 21 5 3"/></>,
  send:      <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
  plus:      <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
  check:     <><polyline points="20 6 9 17 4 12"/></>,
  x:         <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
  alert:     <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
  moon:      <><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></>,
  zap:       <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>,
  trending:  <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
  book:      <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>,
  target:    <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
  refresh:   <><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-.41-5.87"/></>,
  layers:    <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
  chevron:   <><path d="m9 18 6-6-6-6"/></>,
  chevronD:  <><path d="m6 9 6 6 6-6"/></>,
  phone:     <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 5.49 5.49l1.77-1.77a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></>,
  mail:      <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
  calendar:  <><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
  star:      <><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></>,
  info:      <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>,
  grid:      <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>,
  eye:       <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
  eyeOff:    <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></>,
  graduate:  <><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></>,
  clock:     <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
  menu:      <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>,
  arrowR:    <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
};

const Ic = ({ name, size = 18, color = "currentColor", style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    {ICON_PATHS[name]}
  </svg>
);

// ═══════════════════════════════════════════════════════
// SEARCH DATA (all searchable content)
// ═══════════════════════════════════════════════════════
const SEARCH_INDEX = [
  { type: "page", label: "Dashboard", desc: "Main neuro dashboard", page: "dashboard", icon: "dashboard" },
  { type: "page", label: "AI Study Planner", desc: "Weekly plan & task queue", page: "planner", icon: "planner" },
  { type: "page", label: "Focus Mode", desc: "Pomodoro & deep work timer", page: "focus", icon: "focus" },
  { type: "page", label: "Analytics", desc: "Brain load & focus trends", page: "analytics", icon: "analytics" },
  { type: "page", label: "Exam Simulator", desc: "Readiness projections", page: "sims", icon: "sims" },
  { type: "page", label: "AI Advisor", desc: "Chat with your AI coach", page: "ai", icon: "ai" },
  { type: "page", label: "Settings", desc: "Profile & preferences", page: "settings", icon: "settings" },
  { type: "subject", label: "Physics", desc: "Thermodynamics · 68% ready", page: "planner", icon: "book" },
  { type: "subject", label: "Mathematics", desc: "Integral Calculus · 82% ready", page: "planner", icon: "book" },
  { type: "subject", label: "Chemistry", desc: "Organic Reactions · 54% ready", page: "planner", icon: "book" },
  { type: "subject", label: "Biology", desc: "Cell Division · 91% ready", page: "planner", icon: "book" },
  { type: "task", label: "Thermodynamics – Laws", desc: "Physics · Due today", page: "planner", icon: "check" },
  { type: "task", label: "Integration by Parts", desc: "Maths · Due Mar 14", page: "planner", icon: "check" },
  { type: "task", label: "Organic Reaction Mechanisms", desc: "Chemistry · Due tomorrow", page: "planner", icon: "check" },
  { type: "insight", label: "Peak focus: 9–11 AM", desc: "Cognitive insight", page: "analytics", icon: "zap" },
  { type: "insight", label: "Exam risk: Medium", desc: "42 days to exam", page: "sims", icon: "alert" },
];

// ═══════════════════════════════════════════════════════
// PUSH NOTIFICATION SYSTEM
// ═══════════════════════════════════════════════════════
const NOTIFICATIONS = [
  { id: 1, icon: "🔥", title: "Study streak reminder!", body: "You've maintained 14 days — keep it going!", color: C.primary },
  { id: 2, icon: "📚", title: "Session starting soon", body: "Physics – Thermodynamics in 10 minutes.", color: C.secondary },
  { id: 3, icon: "⚡", title: "Peak focus window", body: "9–11 AM is your optimal brain time right now!", color: C.success },
  { id: 4, icon: "⚠️", title: "Backlog alert", body: "Chemistry has 3 overdue tasks. Review your plan.", color: C.warning },
];

const PushNotification = ({ notif, onClose }) => {
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => { setLeaving(true); setTimeout(onClose, 350); }, 5500);
    return () => clearTimeout(t);
  }, [onClose]);
  const close = () => { setLeaving(true); setTimeout(onClose, 350); };
  return (
    <div className={`push-notif ${leaving ? "leave" : "enter"}`}>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <div style={{ width: 42, height: 42, borderRadius: 12, background: notif.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
          {notif.icon}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: C.textPrimary, marginBottom: 3 }}>{notif.title}</div>
          <div style={{ fontSize: 12.5, color: C.textSecondary, lineHeight: 1.5 }}>{notif.body}</div>
        </div>
        <button onClick={close} style={{ background: "none", border: "none", cursor: "pointer", color: C.textMuted, padding: 2, flexShrink: 0 }}>
          <Ic name="x" size={15} />
        </button>
      </div>
      <div style={{ height: 3, borderRadius: 2, background: notif.color + "22", marginTop: 10, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, height: "100%", background: notif.color, borderRadius: 2, animation: "notifProgress 5.5s linear forwards" }} />
      </div>
      <style>{`@keyframes notifProgress{from{width:100%}to{width:0%}}`}</style>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// REUSABLE UI COMPONENTS
// ═══════════════════════════════════════════════════════
const ProgressBar = ({ value, max = 100, color, h = 8 }) => (
  <div className="prog-track" style={{ height: h }}>
    <div className="prog-fill" style={{ width: `${Math.min(100, (value / max) * 100)}%`, height: "100%", background: color || `linear-gradient(90deg,${C.primary},${C.secondary})` }} />
  </div>
);

const MetricCard = ({ title, value, sub, icon, color, trend, onClick }) => (
  <div className="card card-hover" onClick={onClick} style={{ padding: "20px 22px", flex: 1, minWidth: 150 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
      <div style={{ width: 40, height: 40, borderRadius: 12, background: (color || C.primary) + "18", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Ic name={icon} size={18} color={color || C.primary} />
      </div>
      {trend != null && <span style={{ fontSize: 12, fontWeight: 600, color: trend >= 0 ? C.success : "#dc2626" }}>{trend >= 0 ? "↑" : "↓"}{Math.abs(trend)}%</span>}
    </div>
    <div style={{ fontSize: 28, fontWeight: 700, color: C.textPrimary, lineHeight: 1 }}>{value}</div>
    <div style={{ fontSize: 13, color: C.textSecondary, marginTop: 4 }}>{title}</div>
    {sub && <div style={{ fontSize: 11.5, color: C.textMuted, marginTop: 3 }}>{sub}</div>}
  </div>
);

const SparkLine = ({ data, color = C.primary, h = 56 }) => {
  const w = 220;
  const max = Math.max(...data), min = Math.min(...data), rng = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / rng) * (h - 10)}`).join(" ");
  const lastPt = pts.split(" ").pop().split(",");
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`sg${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${pts} ${w},${h}`} fill={`url(#sg${color.replace("#","")})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lastPt[0]} cy={lastPt[1]} r="4" fill={color} />
    </svg>
  );
};

const BrainGauge = ({ value }) => {
  const r = 62, cx = 82, cy = 82;
  const arc = Math.PI * r;
  const color = value < 40 ? C.success : value < 72 ? C.secondary : C.primary;
  const label = value < 40 ? "Low" : value < 72 ? "Optimal" : "Overload";
  return (
    <div style={{ textAlign: "center" }}>
      <svg width={164} height={104} viewBox="0 0 164 104">
        <path d={`M 18 82 A ${r} ${r} 0 0 1 ${18 + r * 2} 82`} fill="none" stroke={C.accent} strokeWidth="14" strokeLinecap="round" />
        <path d={`M 18 82 A ${r} ${r} 0 0 1 ${18 + r * 2} 82`} fill="none" stroke={color} strokeWidth="14" strokeLinecap="round"
          strokeDasharray={arc} strokeDashoffset={arc * (1 - value / 100)} style={{ transition: "stroke-dashoffset 1s ease" }} />
        <text x={cx} y={74} textAnchor="middle" fontSize="24" fontWeight="700" fill={C.textPrimary} fontFamily="'DM Sans',sans-serif">{value}%</text>
        <text x={cx} y={91} textAnchor="middle" fontSize="12.5" fill={color} fontWeight="700" fontFamily="'DM Sans',sans-serif">{label}</text>
      </svg>
    </div>
  );
};

const Toggle = ({ on, onToggle }) => (
  <div onClick={onToggle} style={{ width: 46, height: 26, borderRadius: 13, background: on ? C.primary : C.accent, cursor: "pointer", position: "relative", transition: "background 0.3s", flexShrink: 0 }}>
    <div style={{ position: "absolute", top: 3, left: on ? 23 : 3, width: 20, height: 20, borderRadius: "50%", background: "#fff", transition: "left 0.3s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
  </div>
);

// ═══════════════════════════════════════════════════════
// SEARCH BAR COMPONENT
// ═══════════════════════════════════════════════════════
const SearchBar = ({ navigate }) => {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const results = q.trim().length > 0
    ? SEARCH_INDEX.filter(item =>
        item.label.toLowerCase().includes(q.toLowerCase()) ||
        item.desc.toLowerCase().includes(q.toLowerCase())
      ).slice(0, 7)
    : [];

  useEffect(() => {
    const handler = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const TYPE_COLORS = { page: C.primary, subject: C.secondary, task: C.success, insight: C.warning };
  const TYPE_LABELS = { page: "Page", subject: "Subject", task: "Task", insight: "Insight" };

  return (
    <div ref={ref} style={{ flex: 1, maxWidth: 440, position: "relative" }}>
      <div style={{ position: "relative" }}>
        <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>
          <Ic name="search" size={16} color={C.textMuted} />
        </span>
        <input className="inp" value={q} onChange={e => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Search tasks, subjects, insights…"
          style={{ paddingLeft: 38, height: 40, background: C.bg, fontSize: 13.5 }} />
        {q && <button onClick={() => { setQ(""); setOpen(false); }} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: C.textMuted, display: "flex" }}>
          <Ic name="x" size={14} />
        </button>}
      </div>
      {open && results.length > 0 && (
        <div className="search-results slide-down">
          {results.map((item, i) => (
            <div key={i} className="search-item" onClick={() => { navigate(item.page); setQ(""); setOpen(false); }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: (TYPE_COLORS[item.type] || C.primary) + "18", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Ic name={item.icon} size={15} color={TYPE_COLORS[item.type] || C.primary} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: C.textPrimary }}>{item.label}</div>
                <div style={{ fontSize: 12, color: C.textSecondary }}>{item.desc}</div>
              </div>
              <span style={{ fontSize: 11, background: (TYPE_COLORS[item.type] || C.primary) + "18", color: TYPE_COLORS[item.type] || C.primary, padding: "2px 8px", borderRadius: 6, fontWeight: 600 }}>
                {TYPE_LABELS[item.type]}
              </span>
            </div>
          ))}
        </div>
      )}
      {open && q.trim() && results.length === 0 && (
        <div className="search-results slide-down" style={{ padding: "20px 16px", textAlign: "center" }}>
          <div style={{ fontSize: 13.5, color: C.textMuted }}>No results for "<strong>{q}</strong>"</div>
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// NAVBAR
// ═══════════════════════════════════════════════════════
const AppNavbar = ({ navigate, onToggleSidebar, currentPage }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const h = e => { if (!profileRef.current?.contains(e.target)) setProfileOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  return (
    <div className="navbar" style={{ height: 64, display: "flex", alignItems: "center", padding: "0 20px", gap: 14 }}>
      <button onClick={onToggleSidebar} className="btn btn-ghost btn-sm" style={{ padding: "7px 10px" }}>
        <Ic name="menu" size={18} />
      </button>

      <SearchBar navigate={navigate} />

      <div style={{ flex: 1 }} />

      {/* Streak */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, background: C.primary + "14", padding: "6px 14px", borderRadius: 20 }}>
        <span>🔥</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: C.primary }}>14 Day Streak</span>
      </div>

      {/* Start Focus Button */}
      <button className="btn btn-primary btn-sm" onClick={() => navigate("focus")}
        style={{ gap: 6 }}>
        <Ic name="play" size={13} color="#fff" />Start Focus
      </button>

      {/* Profile dropdown */}
      <div ref={profileRef} style={{ position: "relative" }}>
        <div onClick={() => setProfileOpen(o => !o)}
          style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg,${C.primary},${C.secondary})`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", border: profileOpen ? `2px solid ${C.primary}` : "2px solid transparent" }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>AK</span>
        </div>
        {profileOpen && (
          <div className="dropdown slide-down" style={{ right: 0, top: "calc(100% + 8px)", minWidth: 180 }}>
            <div style={{ padding: "14px 16px", borderBottom: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary }}>Arjun Kumar</div>
              <div style={{ fontSize: 12, color: C.textSecondary }}>arjun@example.com</div>
            </div>
            <div className="dd-item" onClick={() => { navigate("settings"); setProfileOpen(false); }}>
              <Ic name="user" size={15} color={C.textSecondary} />Profile
            </div>
            <div className="dd-item" onClick={() => { navigate("settings"); setProfileOpen(false); }}>
              <Ic name="settings" size={15} color={C.textSecondary} />Settings
            </div>
            <div className="dd-item" onClick={() => navigate("landing")} style={{ color: C.primary }}>
              <Ic name="logout" size={15} color={C.primary} />Logout
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// SIDEBAR
// ═══════════════════════════════════════════════════════
const NAV_ITEMS = [
  { id: "dashboard", icon: "dashboard", label: "Dashboard" },
  { id: "planner",   icon: "planner",   label: "Planner" },
  { id: "focus",     icon: "focus",     label: "Focus Mode" },
  { id: "analytics", icon: "analytics", label: "Analytics" },
  { id: "sims",      icon: "sims",      label: "Simulations" },
  { id: "ai",        icon: "ai",        label: "AI Advisor" },
  { id: "settings",  icon: "settings",  label: "Settings" },
];

const Sidebar = ({ collapsed, active, setActive }) => (
  <div className="sidebar" style={{ width: collapsed ? 72 : 240, minHeight: "100vh", display: "flex", flexDirection: "column", padding: "20px 10px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 6px 24px", overflow: "hidden" }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: C.primary, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Ic name="brain" size={18} color="#fff" />
      </div>
      {!collapsed && <span className="pf" style={{ fontSize: 18, fontWeight: 700, color: "#fff", letterSpacing: "-0.3px", whiteSpace: "nowrap" }}>Neurix</span>}
    </div>

    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      {NAV_ITEMS.map(item => (
        <div key={item.id} className={`sidebar-item${active === item.id ? " active" : ""}`}
          style={{ justifyContent: collapsed ? "center" : "flex-start", padding: collapsed ? "10px 0" : "10px 14px" }}
          onClick={() => setActive(item.id)}>
          <span style={{ flexShrink: 0 }}><Ic name={item.icon} size={18} color="currentColor" /></span>
          {!collapsed && <span style={{ overflow: "hidden" }}>{item.label}</span>}
        </div>
      ))}
    </div>

    {!collapsed && (
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 14, marginTop: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 6px" }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: `linear-gradient(135deg,${C.primary},${C.secondary})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>AK</span>
          </div>
          <div style={{ overflow: "hidden" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", whiteSpace: "nowrap" }}>Arjun Kumar</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", whiteSpace: "nowrap" }}>Premium Plan</div>
          </div>
        </div>
      </div>
    )}
  </div>
);

// ═══════════════════════════════════════════════════════
// RIGHT INSIGHT PANEL
// ═══════════════════════════════════════════════════════
const InsightPanel = ({ navigate }) => (
  <div style={{ width: 296, minHeight: "100%", background: C.bgCard, borderLeft: `1px solid ${C.border}`, padding: "22px 16px", display: "flex", flexDirection: "column", gap: 18, overflowY: "auto" }}>
    <div>
      <p className="section-label" style={{ marginBottom: 14 }}>AI Insights</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {[
          { icon: "zap", title: "Peak Focus", text: "Your focus peaks between 9–11 AM.", color: C.primary },
          { icon: "moon", title: "Sleep Recovery", text: "7.2h avg. Recovery at 84%.", color: C.info },
          { icon: "trending", title: "Syllabus Pace", text: "On track for 83% before exam.", color: C.success },
          { icon: "alert", title: "Backlog Risk", text: "Thermodynamics 3 days behind.", color: C.warning },
        ].map((ins, i) => (
          <div key={i} className="card" style={{ padding: "11px 13px" }}>
            <div style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: ins.color + "18", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Ic name={ins.icon} size={14} color={ins.color} />
              </div>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: C.textPrimary, marginBottom: 2 }}>{ins.title}</div>
                <div style={{ fontSize: 12, color: C.textSecondary, lineHeight: 1.45 }}>{ins.text}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="card" style={{ padding: 16, background: `linear-gradient(135deg,${C.primary}0d,${C.secondary}12)`, borderColor: C.primary + "28" }}>
      <div style={{ fontSize: 11.5, fontWeight: 700, color: C.primary, marginBottom: 8 }}>📅 NEXT SESSION</div>
      <div style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary }}>Physics – Mechanics</div>
      <div style={{ fontSize: 12, color: C.textSecondary, margin: "3px 0 12px" }}>Today, 9:00 AM · 90 mins</div>
      <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: "9px" }} onClick={() => navigate("focus")}>
        Start Now
      </button>
    </div>

    <div style={{ background: C.dark, borderRadius: 14, padding: 16, marginTop: "auto" }}>
      <div style={{ fontSize: 18, marginBottom: 8 }}>✨</div>
      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.88)", lineHeight: 1.6, fontStyle: "italic" }}>
        "Consistency beats intensity. You're building something remarkable."
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════
// ADD TASK MODAL
// ═══════════════════════════════════════════════════════
const AddTaskModal = ({ onClose, onAdd }) => {
  const [form, setForm] = useState({ subject: "Physics", topic: "", time: "9:00 AM", duration: "60", priority: "Medium", difficulty: 3 });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 className="pf" style={{ fontSize: 22, fontWeight: 700, color: C.textPrimary }}>Add New Task</h2>
          <button onClick={onClose} className="btn btn-ghost btn-sm" style={{ padding: "6px 10px" }}><Ic name="x" size={16} /></button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", gap: 14 }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 6 }}>Subject</label>
              <select className="inp" value={form.subject} onChange={e => set("subject", e.target.value)} style={{ cursor: "pointer" }}>
                {["Physics", "Mathematics", "Chemistry", "Biology", "Revision", "Mock Test"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 6 }}>Priority</label>
              <select className="inp" value={form.priority} onChange={e => set("priority", e.target.value)} style={{ cursor: "pointer" }}>
                {["High", "Medium", "Low"].map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 6 }}>Topic / Task Name</label>
            <input className="inp" value={form.topic} onChange={e => set("topic", e.target.value)} placeholder="e.g. Thermodynamics – Laws & Applications" />
          </div>
          <div style={{ display: "flex", gap: 14 }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 6 }}>Time Slot</label>
              <input className="inp" value={form.time} onChange={e => set("time", e.target.value)} placeholder="9:00 AM" />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 6 }}>Duration (mins)</label>
              <input className="inp" type="number" value={form.duration} onChange={e => set("duration", e.target.value)} min="15" max="240" />
            </div>
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 8 }}>
              Difficulty: <span style={{ color: C.primary, fontWeight: 700 }}>{["", "Very Easy", "Easy", "Medium", "Hard", "Very Hard"][form.difficulty]}</span>
            </label>
            <input type="range" min="1" max="5" value={form.difficulty} onChange={e => set("difficulty", Number(e.target.value))} />
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            <button className="btn btn-ghost" style={{ flex: 1, justifyContent: "center" }} onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" style={{ flex: 2, justifyContent: "center" }}
              onClick={() => { if (form.topic.trim()) { onAdd(form); onClose(); } }}>
              <Ic name="plus" size={15} color="#fff" />Add Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// PAGE: DASHBOARD
// ═══════════════════════════════════════════════════════
const DashboardPage = ({ navigate }) => {
  const [tasks, setTasks] = useState([
    { id: 1, subject: "Physics", topic: "Thermodynamics", time: "9:00–10:30 AM", done: false, priority: "High" },
    { id: 2, subject: "Maths", topic: "Integral Calculus", time: "11:00–12:00 PM", done: true, priority: "Medium" },
    { id: 3, subject: "Chemistry", topic: "Organic Reactions", time: "2:00–3:30 PM", done: false, priority: "High" },
    { id: 4, subject: "Biology", topic: "Cell Division", time: "4:00–5:00 PM", done: false, priority: "Low" },
  ]);

  const toggleTask = id => setTasks(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t));

  return (
    <div className="fade-up" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 22 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 className="pf" style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary }}>Good morning, Arjun 👋</h1>
          <p style={{ fontSize: 13.5, color: C.textSecondary, marginTop: 5 }}>Thursday, 12 March 2026 · Exam in 42 days</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate("planner")}>
            <Ic name="calendar" size={14} />View Full Plan
          </button>
          <button className="btn btn-primary" onClick={() => navigate("focus")}>
            <Ic name="play" size={14} color="#fff" />Start Focus Session
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <MetricCard title="Performance Index" value="78" sub="Stable" icon="zap" color={C.primary} trend={5} onClick={() => navigate("analytics")} />
        <MetricCard title="Focus Hours Today" value="3.4h" sub="Goal: 5h" icon="focus" color={C.secondary} trend={12} onClick={() => navigate("focus")} />
        <MetricCard title="Tasks Completed" value="6/10" sub="60% today" icon="check" color={C.success} trend={-8} onClick={() => navigate("planner")} />
        <MetricCard title="Sleep Score" value="84%" sub="7.2h last night" icon="moon" color={C.info} trend={3} onClick={() => navigate("analytics")} />
      </div>

      <div style={{ display: "flex", gap: 18 }}>
        {/* Today's plan */}
        <div className="card" style={{ flex: 2, padding: "22px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <h2 style={{ fontSize: 15.5, fontWeight: 700, color: C.textPrimary }}>Today's Study Plan</h2>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate("planner")}>Edit Plan</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {tasks.map(t => (
              <div key={t.id} onClick={() => toggleTask(t.id)}
                style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 13px", borderRadius: 12, background: t.done ? C.accent + "38" : C.bg, border: `1px solid ${t.done ? C.accent : C.border}`, cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${t.done ? C.primary : C.border}`, background: t.done ? C.primary : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.2s" }}>
                  {t.done && <Ic name="check" size={13} color="#fff" />}
                </div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: t.done ? C.textMuted : C.textPrimary, textDecoration: t.done ? "line-through" : "none" }}>
                    {t.subject} · {t.topic}
                  </span>
                  <div style={{ fontSize: 12, color: C.textMuted, marginTop: 2 }}>{t.time}</div>
                </div>
                <span style={{ fontSize: 11, padding: "3px 9px", borderRadius: 20, fontWeight: 600, background: t.priority === "High" ? C.primary + "18" : t.priority === "Medium" ? C.secondary + "22" : C.accent, color: t.priority === "High" ? C.primary : t.priority === "Medium" ? C.dark : C.textSecondary }}>
                  {t.priority}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="card" style={{ padding: "20px 22px", textAlign: "center" }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary, marginBottom: 2 }}>Brain Load Meter</h3>
            <p style={{ fontSize: 12, color: C.textSecondary, marginBottom: 8 }}>Current cognitive load</p>
            <BrainGauge value={62} />
          </div>
          <div className="card" style={{ padding: "16px 18px", borderColor: C.primary + "38", background: C.primary + "06" }}>
            <div style={{ display: "flex", gap: 9 }}>
              <Ic name="alert" size={17} color={C.primary} style={{ flexShrink: 0, marginTop: 1 }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.primary }}>Exam Risk: Medium</div>
                <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 4, lineHeight: 1.5 }}>3 topics at risk. <span style={{ color: C.primary, cursor: "pointer", textDecoration: "underline" }} onClick={() => navigate("planner")}>Review planner →</span></div>
              </div>
            </div>
          </div>
          <div className="card" style={{ padding: "18px 20px" }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: C.textPrimary, marginBottom: 10 }}>Weekly Focus Trend</div>
            <SparkLine data={[2.1, 3.4, 2.8, 4.2, 3.9, 4.7, 3.4]} h={52} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5 }}>
              <span style={{ fontSize: 11, color: C.textMuted }}>Mon</span><span style={{ fontSize: 11, color: C.textMuted }}>Sun</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subject readiness */}
      <div className="card" style={{ padding: "22px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
          <h2 style={{ fontSize: 15.5, fontWeight: 700, color: C.textPrimary }}>Subject Readiness</h2>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate("analytics")}>View Analytics</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[{ s: "Physics", p: 68, c: C.primary }, { s: "Mathematics", p: 82, c: C.secondary }, { s: "Chemistry", p: 54, c: C.warning }, { s: "Biology", p: 91, c: C.success }].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.textPrimary, width: 100, flexShrink: 0 }}>{item.s}</span>
              <div style={{ flex: 1 }}><ProgressBar value={item.p} color={item.c} h={9} /></div>
              <span style={{ fontSize: 13, fontWeight: 700, color: item.c, width: 38, textAlign: "right" }}>{item.p}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// PAGE: PLANNER
// ═══════════════════════════════════════════════════════
const PlannerPage = ({ navigate }) => {
  const [showAddTask, setShowAddTask] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [tasks, setTasks] = useState([
    { id: 1, subject: "Physics", topic: "Thermodynamics", time: "9:00 AM", duration: "90", priority: "High", difficulty: 4 },
    { id: 2, subject: "Maths", topic: "Integration by Parts", time: "11:00 AM", duration: "60", priority: "Medium", difficulty: 3 },
    { id: 3, subject: "Chemistry", topic: "Organic Reactions", time: "2:00 PM", duration: "90", priority: "High", difficulty: 4 },
    { id: 4, subject: "Biology", topic: "Cell Division", time: "4:00 PM", duration: "60", priority: "Low", difficulty: 2 },
  ]);

  const [calTasks, setCalTasks] = useState([
    { day: 0, subject: "Physics", duration: 90, color: C.primary },
    { day: 0, subject: "Maths", duration: 60, color: C.secondary },
    { day: 1, subject: "Chemistry", duration: 120, color: C.warning },
    { day: 2, subject: "Biology", duration: 60, color: C.success },
    { day: 2, subject: "Physics", duration: 90, color: C.primary },
    { day: 3, subject: "Maths", duration: 90, color: C.secondary },
    { day: 4, subject: "Revision", duration: 120, color: C.info },
    { day: 5, subject: "Mock Test", duration: 180, color: C.primary },
  ]);

  const regenerate = () => {
    setRegenerating(true);
    setTimeout(() => {
      const shuffled = [...calTasks].sort(() => Math.random() - 0.5).map((t, i) => ({ ...t, day: i % 6 }));
      setCalTasks(shuffled);
      setRegenerating(false);
    }, 1400);
  };

  const addTask = (form) => {
    const colors = { Physics: C.primary, Mathematics: C.secondary, Maths: C.secondary, Chemistry: C.warning, Biology: C.success, Revision: C.info, "Mock Test": C.dark };
    setTasks(ts => [...ts, { id: Date.now(), ...form }]);
    setCalTasks(ct => [...ct, { day: Math.floor(Math.random() * 6), subject: form.subject, duration: Number(form.duration), color: colors[form.subject] || C.primary }]);
  };

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="fade-up" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 22 }}>
      {showAddTask && <AddTaskModal onClose={() => setShowAddTask(false)} onAdd={addTask} />}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="pf" style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary }}>AI Study Planner</h1>
          <p style={{ fontSize: 13.5, color: C.textSecondary, marginTop: 5 }}>Week of March 10–16, 2026</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-ghost btn-sm" onClick={regenerate} disabled={regenerating}
            style={{ opacity: regenerating ? 0.7 : 1 }}>
            <Ic name="refresh" size={14} style={{ animation: regenerating ? "spin 0.8s linear infinite" : "none" }} />
            {regenerating ? "Regenerating…" : "Regenerate Plan"}
          </button>
          <button className="btn btn-primary" onClick={() => setShowAddTask(true)}>
            <Ic name="plus" size={14} color="#fff" />Add Task
          </button>
        </div>
      </div>

      {/* Weekly calendar */}
      <div className="card" style={{ padding: "20px 22px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 10 }}>
          {days.map((d, i) => {
            const daytasks = calTasks.filter(t => t.day === i);
            const isToday = i === 3;
            return (
              <div key={d}>
                <div style={{ textAlign: "center", marginBottom: 6 }}>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: isToday ? C.primary : C.textMuted, textTransform: "uppercase", letterSpacing: "0.5px" }}>{d}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: isToday ? "#fff" : C.textSecondary, width: 32, height: 32, borderRadius: "50%", background: isToday ? C.primary : "transparent", display: "flex", alignItems: "center", justifyContent: "center", margin: "4px auto 8px" }}>{10 + i}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 5, minHeight: 72 }}>
                  {daytasks.map((t, j) => (
                    <div key={j} style={{ background: t.color + "1c", borderLeft: `3px solid ${t.color}`, borderRadius: "0 8px 8px 0", padding: "5px 7px" }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: t.color, lineHeight: 1.3 }}>{t.subject}</div>
                      <div style={{ fontSize: 10, color: C.textMuted }}>{t.duration}m</div>
                    </div>
                  ))}
                  {daytasks.length === 0 && <div style={{ textAlign: "center", fontSize: 11, color: C.textMuted, paddingTop: 10 }}>Rest</div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display: "flex", gap: 18 }}>
        {/* Priority queue */}
        <div className="card" style={{ flex: 2, padding: "22px 24px" }}>
          <h3 style={{ fontSize: 15.5, fontWeight: 700, color: C.textPrimary, marginBottom: 16 }}>Priority Task Queue</h3>
          {tasks.map((t, i) => (
            <div key={t.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 0", borderBottom: i < tasks.length - 1 ? `1px solid ${C.border}` : "none" }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: C.primary + "14", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: C.primary, flexShrink: 0 }}>{i + 1}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: C.textPrimary }}>{t.subject} · {t.topic}</div>
                <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 2 }}>{t.time} · {t.duration} mins</div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontSize: 11, padding: "3px 9px", borderRadius: 20, fontWeight: 600, background: t.priority === "High" ? C.primary + "18" : t.priority === "Medium" ? C.secondary + "22" : C.accent, color: t.priority === "High" ? C.primary : t.priority === "Medium" ? C.dark : C.textSecondary }}>{t.priority}</span>
                <button onClick={() => setTasks(ts => ts.filter(x => x.id !== t.id))} style={{ background: "none", border: "none", cursor: "pointer", color: C.textMuted, display: "flex", padding: 2 }}>
                  <Ic name="x" size={14} />
                </button>
              </div>
            </div>
          ))}
          {tasks.length === 0 && (
            <div style={{ textAlign: "center", padding: "28px 0", color: C.textMuted, fontSize: 14 }}>
              No tasks yet. <span style={{ color: C.primary, cursor: "pointer" }} onClick={() => setShowAddTask(true)}>Add one →</span>
            </div>
          )}
        </div>

        {/* AI recs */}
        <div className="card" style={{ flex: 1, padding: "22px 24px" }}>
          <h3 style={{ fontSize: 15.5, fontWeight: 700, color: C.textPrimary, marginBottom: 14 }}>AI Recommendations</h3>
          {[
            { icon: "zap", text: "Schedule Thermodynamics in your 9–11 AM peak window for 40% better retention.", color: C.primary },
            { icon: "moon", text: "A 15-min pre-sleep review improves long-term memory consolidation.", color: C.info },
            { icon: "alert", text: "Chemistry backlog detected. Add 1 extra session this weekend.", color: C.warning },
          ].map((r, i) => (
            <div key={i} style={{ padding: "12px 13px", borderRadius: 12, background: r.color + "0c", borderLeft: `3px solid ${r.color}`, marginBottom: 10 }}>
              <div style={{ display: "flex", gap: 8 }}>
                <Ic name={r.icon} size={14} color={r.color} style={{ flexShrink: 0, marginTop: 1 }} />
                <span style={{ fontSize: 12.5, color: C.textSecondary, lineHeight: 1.5 }}>{r.text}</span>
              </div>
            </div>
          ))}
          <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 8 }} onClick={() => navigate("focus")}>
            <Ic name="play" size={14} color="#fff" />Start Focus Session
          </button>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// PAGE: FOCUS MODE
// ═══════════════════════════════════════════════════════
const FocusModePage = ({ navigate }) => {
  const MODES = { Pomodoro: 25 * 60, "Deep Work": 90 * 60, Custom: 45 * 60 };
  const [mode, setMode] = useState("Pomodoro");
  const [secs, setSecs] = useState(MODES["Pomodoro"]);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);

  useEffect(() => {
    setSecs(MODES[mode]); setRunning(false);
  }, [mode]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSecs(s => { if (s <= 1) { setSessions(n => n + 1); setRunning(false); return MODES[mode]; } return s - 1; }), 1000);
    return () => clearInterval(t);
  }, [running, mode]);

  const total = MODES[mode];
  const prog = 1 - secs / total;
  const r = 108, cx = 140, cy = 140, circ = 2 * Math.PI * r;
  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="fade-up" style={{ padding: 32, display: "flex", flexDirection: "column", alignItems: "center", gap: 28, minHeight: "80vh", justifyContent: "center", background: `radial-gradient(ellipse at 50% 20%,${C.primary}10 0%,transparent 60%)` }}>
      <div style={{ textAlign: "center" }}>
        <h1 className="pf" style={{ fontSize: 30, fontWeight: 700, color: C.textPrimary }}>Focus Mode</h1>
        <p style={{ fontSize: 14, color: C.textSecondary, marginTop: 5 }}>Physics · Thermodynamics Chapter 3</p>
      </div>

      <div style={{ display: "flex", gap: 6, background: C.accent + "55", padding: 4, borderRadius: 12 }}>
        {Object.keys(MODES).map(m => (
          <button key={m} className={`tab-btn${mode === m ? " active" : ""}`} onClick={() => setMode(m)}>{m}</button>
        ))}
      </div>

      <div style={{ position: "relative" }}>
        <svg width={280} height={280} viewBox="0 0 280 280">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.accent} strokeWidth="10" />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.primary} strokeWidth="10" strokeLinecap="round"
            strokeDasharray={circ} strokeDashoffset={circ * (1 - prog)}
            style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%", transition: "stroke-dashoffset 1s linear" }} />
          <text x={cx} y={cx - 10} textAnchor="middle" fontSize="48" fontWeight="700" fill={C.textPrimary} fontFamily="'DM Sans',sans-serif">{fmt(secs)}</text>
          <text x={cx} y={cx + 16} textAnchor="middle" fontSize="14" fill={C.textSecondary} fontFamily="'DM Sans',sans-serif">{running ? "Stay focused…" : "Ready to begin"}</text>
          <text x={cx} y={cx + 36} textAnchor="middle" fontSize="12.5" fill={C.primary} fontWeight="700" fontFamily="'DM Sans',sans-serif">{mode}</text>
        </svg>
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        <button className="btn btn-ghost" onClick={() => { setSecs(total); setRunning(false); }}>Reset</button>
        <button className="btn btn-primary" style={{ minWidth: 160, justifyContent: "center", padding: "12px 28px", fontSize: 15 }} onClick={() => setRunning(r => !r)}>
          {running ? "⏸ Pause" : <><Ic name="play" size={16} color="#fff" />Start Session</>}
        </button>
      </div>

      <div className="card" style={{ padding: "16px 24px", display: "flex", gap: 24, width: "100%", maxWidth: 520 }}>
        {[{ v: sessions, l: "Sessions Done" }, { v: "87%", l: "Flow Score" }, { v: sessions > 0 ? "🎯" : fmt(total - secs > 0 ? total - secs : 0), l: "Time Focused" }].map((stat, i) => (
          <div key={i} style={{ flex: 1, textAlign: "center" }}>
            {i > 0 && <div style={{ position: "absolute", width: 1, background: C.border, top: 0, bottom: 0 }} />}
            <div style={{ fontSize: 22, fontWeight: 700, color: C.primary }}>{stat.v}</div>
            <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 3 }}>{stat.l}</div>
          </div>
        ))}
      </div>

      <button className="btn btn-ghost btn-sm" onClick={() => navigate("dashboard")}>← Back to Dashboard</button>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// PAGE: ANALYTICS
// ═══════════════════════════════════════════════════════
const AnalyticsPage = ({ navigate }) => {
  const [tab, setTab] = useState("overview");
  return (
    <div className="fade-up" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 22 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="pf" style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary }}>Neuro Analytics</h1>
          <p style={{ fontSize: 13.5, color: C.textSecondary, marginTop: 5 }}>14-day performance overview</p>
        </div>
        <div style={{ display: "flex", gap: 6, background: C.accent + "55", padding: 4, borderRadius: 12 }}>
          {["overview", "flow", "risk"].map(t => (
            <button key={t} className={`tab-btn${tab === t ? " active" : ""}`} onClick={() => setTab(t)} style={{ textTransform: "capitalize" }}>{t === "risk" ? "Risk" : t === "flow" ? "Flow State" : "Overview"}</button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <MetricCard title="Avg. Focus Hours" value="3.9h" sub="Per day" icon="focus" color={C.primary} trend={14} />
        <MetricCard title="Task Completion" value="87%" sub="Rate" icon="check" color={C.secondary} trend={6} />
        <MetricCard title="Brain Load Avg" value="61%" sub="Optimal range" icon="brain" color={C.info} trend={-3} />
        <MetricCard title="Sleep Consistency" value="84%" sub="7.1h avg" icon="moon" color={C.success} trend={8} />
      </div>

      {tab === "overview" && (
        <div style={{ display: "flex", gap: 18 }}>
          <div className="card" style={{ flex: 1, padding: "22px 24px" }}>
            <h3 style={{ fontSize: 14.5, fontWeight: 700, color: C.textPrimary, marginBottom: 14 }}>Brain Load Trend (14 days)</h3>
            <SparkLine data={[45, 62, 58, 71, 66, 54, 48, 62, 73, 59, 52, 68, 62, 55]} color={C.primary} h={68} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
              <span style={{ fontSize: 11, color: C.textMuted }}>Mar 1</span><span style={{ fontSize: 11, color: C.textMuted }}>Mar 14</span>
            </div>
          </div>
          <div className="card" style={{ flex: 1, padding: "22px 24px" }}>
            <h3 style={{ fontSize: 14.5, fontWeight: 700, color: C.textPrimary, marginBottom: 14 }}>Daily Focus Hours</h3>
            <SparkLine data={[2.1, 3.4, 2.8, 4.2, 3.9, 4.7, 3.4, 4.1, 3.8, 5.2, 4.4, 3.9, 4.6, 3.7]} color={C.secondary} h={68} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
              <span style={{ fontSize: 11, color: C.textMuted }}>Mar 1</span><span style={{ fontSize: 11, color: C.textMuted }}>Mar 14</span>
            </div>
          </div>
          <div className="card" style={{ flex: 1, padding: "22px 24px" }}>
            <h3 style={{ fontSize: 14.5, fontWeight: 700, color: C.textPrimary, marginBottom: 14 }}>Peak Focus Hours</h3>
            {[{ t: "9–10 AM", s: 92 }, { t: "10–11 AM", s: 88 }, { t: "2–3 PM", s: 64 }, { t: "7–8 PM", s: 71 }].map((h, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: C.textSecondary, width: 68, flexShrink: 0 }}>{h.t}</span>
                <div style={{ flex: 1 }}><ProgressBar value={h.s} color={h.s > 80 ? C.primary : C.secondary} h={8} /></div>
                <span style={{ fontSize: 12, fontWeight: 700, color: C.textPrimary, width: 34, textAlign: "right" }}>{h.s}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "flow" && (
        <div className="card" style={{ padding: "28px 32px" }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: C.textPrimary, marginBottom: 6 }}>Flow State Analysis</h3>
          <p style={{ fontSize: 13.5, color: C.textSecondary, marginBottom: 24 }}>Based on your last 14 focus sessions</p>
          <div style={{ display: "flex", gap: 24 }}>
            <div style={{ flex: 1, background: C.primary + "0a", borderRadius: 14, padding: 20, border: `1px solid ${C.primary}25` }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: C.primary }}>9–11 AM</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.textPrimary, marginTop: 4 }}>Peak Performance Window</div>
              <div style={{ fontSize: 13, color: C.textSecondary, marginTop: 6, lineHeight: 1.5 }}>Your brain achieves the deepest focus states between 9 and 11 AM, with an average flow score of 92%.</div>
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
              {[{ label: "Flow sessions this week", value: "6", icon: "zap", color: C.primary }, { label: "Avg flow duration", value: "47 min", icon: "clock", color: C.secondary }, { label: "Best flow day", value: "Wednesday", icon: "star", color: C.success }].map((s, i) => (
                <div key={i} className="card" style={{ padding: "14px 16px", display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: s.color + "18", display: "flex", alignItems: "center", justifyContent: "center" }}><Ic name={s.icon} size={16} color={s.color} /></div>
                  <div><div style={{ fontSize: 18, fontWeight: 700, color: C.textPrimary }}>{s.value}</div><div style={{ fontSize: 12, color: C.textSecondary }}>{s.label}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "risk" && (
        <div className="card" style={{ padding: "28px 32px" }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: C.textPrimary, marginBottom: 20 }}>Academic Risk Dashboard</h3>
          <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
            {[{ sub: "Physics", risk: 38, trend: "↑", color: C.warning }, { sub: "Maths", risk: 18, trend: "↓", color: C.success }, { sub: "Chemistry", risk: 62, trend: "↑↑", color: C.primary }, { sub: "Biology", risk: 9, trend: "↓", color: C.success }].map((s, i) => (
              <div key={i} className="card" style={{ flex: 1, minWidth: 130, padding: "18px 20px", background: s.color + "08", borderColor: s.color + "2c" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary }}>{s.sub}</div>
                <div style={{ fontSize: 30, fontWeight: 800, color: s.color, margin: "6px 0 4px" }}>{s.risk}%</div>
                <div style={{ fontSize: 12.5, color: s.risk > 40 ? C.primary : C.success, fontWeight: 600 }}>Risk {s.trend}</div>
                <div style={{ marginTop: 10 }}><ProgressBar value={s.risk} color={s.color} h={6} /></div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, padding: "16px 18px", borderRadius: 12, background: C.primary + "0c", border: `1px solid ${C.primary}28` }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.primary, marginBottom: 6 }}>Overall Exam Readiness Score</div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ fontSize: 40, fontWeight: 800, color: C.textPrimary }}>67%</div>
              <div style={{ flex: 1 }}><ProgressBar value={67} h={12} /></div>
              <button className="btn btn-primary btn-sm" onClick={() => navigate("sims")}>Simulate →</button>
            </div>
          </div>
        </div>
      )}

      {/* Subject breakdown */}
      <div className="card" style={{ padding: "22px 24px" }}>
        <h2 style={{ fontSize: 15.5, fontWeight: 700, color: C.textPrimary, marginBottom: 18 }}>Subject Performance Breakdown</h2>
        <div style={{ display: "flex", gap: 16 }}>
          {[{ s: "Physics", t: 28, d: 19, p: 68, c: C.primary }, { s: "Maths", t: 32, d: 26, p: 81, c: C.secondary }, { s: "Chemistry", t: 24, d: 13, p: 54, c: C.warning }, { s: "Biology", t: 18, d: 16, p: 89, c: C.success }].map((item, i) => (
            <div key={i} className="card" style={{ flex: 1, padding: "16px 18px", background: item.c + "08", borderColor: item.c + "28" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary, marginBottom: 6 }}>{item.s}</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: item.c }}>{item.p}%</div>
              <div style={{ fontSize: 12, color: C.textSecondary, margin: "3px 0 10px" }}>{item.d}/{item.t} tasks done</div>
              <ProgressBar value={item.p} color={item.c} h={6} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// PAGE: EXAM SIMULATOR
// ═══════════════════════════════════════════════════════
const SimsPage = () => {
  const [studyH, setStudyH] = useState(5);
  const [sleepH, setSleepH] = useState(7);
  const [focusPct, setFocusPct] = useState(70);
  const readiness = Math.min(98, Math.round(studyH * 7.5 + sleepH * 3.8 + focusPct * 0.28));
  const r = 78, cx = 95, cy = 95, circ = 2 * Math.PI * r;

  return (
    <div className="fade-up" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 22 }}>
      <div>
        <h1 className="pf" style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary }}>Exam Readiness Simulator</h1>
        <p style={{ fontSize: 13.5, color: C.textSecondary, marginTop: 5 }}>Adjust variables to project your exam performance</p>
      </div>
      <div style={{ display: "flex", gap: 22 }}>
        <div className="card" style={{ flex: 1, padding: "28px 30px", display: "flex", flexDirection: "column", gap: 26 }}>
          <h3 style={{ fontSize: 15.5, fontWeight: 700, color: C.textPrimary }}>Adjust Variables</h3>
          {[
            { label: "Daily Study Hours", v: studyH, set: setStudyH, min: 1, max: 12, unit: "h/day", icon: "book" },
            { label: "Sleep Duration", v: sleepH, set: setSleepH, min: 4, max: 10, unit: "hrs", icon: "moon" },
            { label: "Focus Intensity", v: focusPct, set: setFocusPct, min: 10, max: 100, unit: "%", icon: "zap" },
          ].map((ctrl, i) => (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Ic name={ctrl.icon} size={15} color={C.primary} /><span style={{ fontSize: 14, fontWeight: 600, color: C.textPrimary }}>{ctrl.label}</span></div>
                <span style={{ fontSize: 14, fontWeight: 700, color: C.primary }}>{ctrl.v}{ctrl.unit}</span>
              </div>
              <input type="range" min={ctrl.min} max={ctrl.max} value={ctrl.v} onChange={e => ctrl.set(Number(e.target.value))} />
            </div>
          ))}
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="card" style={{ padding: "28px 24px", textAlign: "center", background: `linear-gradient(135deg,${C.primary}0a,${C.secondary}0f)`, borderColor: C.primary + "22" }}>
            <p className="section-label" style={{ marginBottom: 16 }}>Projected Readiness</p>
            <svg width={190} height={190} style={{ overflow: "visible" }}>
              <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.accent} strokeWidth="13" />
              <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.primary} strokeWidth="13" strokeLinecap="round"
                strokeDasharray={circ} strokeDashoffset={circ * (1 - readiness / 100)}
                style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%", transition: "stroke-dashoffset 0.8s ease" }} />
              <text x={cx} y={cx - 6} textAnchor="middle" fontSize="40" fontWeight="700" fill={C.textPrimary} fontFamily="'DM Sans',sans-serif">{readiness}%</text>
              <text x={cx} y={cx + 20} textAnchor="middle" fontSize="13" fill={readiness >= 80 ? C.success : readiness >= 60 ? C.secondary : C.primary} fontWeight="700" fontFamily="'DM Sans',sans-serif">
                {readiness >= 80 ? "Well Prepared" : readiness >= 60 ? "Moderate Risk" : "High Risk"}
              </text>
            </svg>
          </div>
          <div className="card" style={{ padding: "20px 22px" }}>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary, marginBottom: 14 }}>Subject Forecast</h4>
            {[{ s: "Physics", d: -8 }, { s: "Maths", d: +4 }, { s: "Chemistry", d: -14 }, { s: "Biology", d: +9 }].map((item, i) => {
              const p = Math.max(5, Math.min(98, readiness + item.d));
              return (
                <div key={i} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 13, color: C.textPrimary, fontWeight: 500 }}>{item.s}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: p >= 75 ? C.success : p >= 55 ? C.secondary : C.primary }}>{p}%</span>
                  </div>
                  <ProgressBar value={p} color={p >= 75 ? C.success : p >= 55 ? C.secondary : C.primary} h={7} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// PAGE: AI ADVISOR
// ═══════════════════════════════════════════════════════
const AiAdvisorPage = () => {
  const [msgs, setMsgs] = useState([
    { role: "ai", text: "Hi Arjun! I've analyzed your last 7 days. At your current pace, you'll complete 83% of your syllabus before the exam. Want recommendations?" },
    { role: "user", text: "Yes, what should I prioritize this week?" },
    { role: "ai", text: "Based on your backlog and cognitive patterns, prioritize: (1) Thermodynamics – 3 sessions, (2) Organic Chemistry – 2 sessions, (3) Integration practice – 30 min daily. Your sleep data shows optimal absorption between 9–11 AM." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  const send = () => {
    if (!input.trim()) return;
    const q = input;
    setMsgs(m => [...m, { role: "user", text: q }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMsgs(m => [...m, { role: "ai", text: `Great question! Based on your study performance (78/100) and current brain load (62%), I recommend scheduling that during your 9–11 AM window when your cognitive capacity peaks. This approach would improve retention by approximately 40% compared to evening sessions.` }]);
      setTyping(false);
    }, 1600);
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  return (
    <div className="fade-up" style={{ padding: 28, display: "flex", flexDirection: "column", height: "calc(100vh - 64px)" }}>
      <div style={{ marginBottom: 18 }}>
        <h1 className="pf" style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary }}>AI Advisor</h1>
        <p style={{ fontSize: 13.5, color: C.textSecondary, marginTop: 5 }}>Powered by your study performance, sleep trends & brain load data</p>
      </div>
      <div className="card" style={{ flex: 1, padding: 20, overflowY: "auto", display: "flex", flexDirection: "column", gap: 14, marginBottom: 14 }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
            {m.role === "ai" && (
              <div style={{ width: 34, height: 34, borderRadius: "50%", background: C.primary, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Ic name="brain" size={16} color="#fff" />
              </div>
            )}
            <div style={{ maxWidth: "72%", padding: "12px 16px", borderRadius: m.role === "ai" ? "0 14px 14px 14px" : "14px 0 14px 14px", background: m.role === "ai" ? C.accent : C.primary, fontSize: 14, lineHeight: 1.6, color: m.role === "user" ? "#fff" : C.textPrimary }}>
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: C.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Ic name="brain" size={16} color="#fff" />
            </div>
            <div style={{ padding: "14px 18px", borderRadius: "0 14px 14px 14px", background: C.accent, display: "flex", gap: 6 }}>
              {[0, 1, 2].map(i => <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: C.secondary, animation: "pulse 1.2s infinite", animationDelay: `${i * 0.2}s` }} />)}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
        {["What should I study tomorrow?", "How is my exam readiness?", "Optimize my sleep schedule"].map((s, i) => (
          <button key={i} onClick={() => setInput(s)} style={{ padding: "6px 14px", borderRadius: 20, border: `1px solid ${C.primary}30`, background: C.primary + "0f", color: C.primary, fontSize: 12.5, fontWeight: 600, cursor: "pointer" }}>{s}</button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <input className="inp" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Ask your AI advisor anything…" style={{ flex: 1 }} />
        <button className="btn btn-primary" onClick={send} style={{ width: 48, justifyContent: "center", padding: 0 }}>
          <Ic name="send" size={17} color="#fff" />
        </button>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// PAGE: SETTINGS
// ═══════════════════════════════════════════════════════
const SettingsPage = () => {
  const [toggles, setToggles] = useState({ sms: true, email: false, focus: true, weekly: true });
  const [tab, setTab] = useState("profile");

  return (
    <div className="fade-up" style={{ padding: 28, maxWidth: 740 }}>
      <h1 className="pf" style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary, marginBottom: 22 }}>Settings</h1>
      <div style={{ display: "flex", gap: 6, background: C.accent + "55", padding: 4, borderRadius: 12, marginBottom: 24, width: "fit-content" }}>
        {["profile", "notifications", "theme"].map(t => (
          <button key={t} className={`tab-btn${tab === t ? " active" : ""}`} onClick={() => setTab(t)} style={{ textTransform: "capitalize" }}>{t}</button>
        ))}
      </div>

      {tab === "profile" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="card" style={{ padding: "24px 28px" }}>
            <h2 style={{ fontSize: 15.5, fontWeight: 700, color: C.textPrimary, marginBottom: 20 }}>Profile</h2>
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 24 }}>
              <div style={{ width: 72, height: 72, borderRadius: "50%", background: `linear-gradient(135deg,${C.primary},${C.secondary})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>AK</span>
              </div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700, color: C.textPrimary }}>Arjun Kumar</div>
                <div style={{ fontSize: 13, color: C.textSecondary, marginTop: 2 }}>arjun@example.com · Premium Plan</div>
                <button className="btn btn-ghost btn-sm" style={{ marginTop: 8 }}>Change Photo</button>
              </div>
            </div>
            <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
              <div style={{ flex: 1 }}><label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 6 }}>Full Name</label><input className="inp" defaultValue="Arjun Kumar" /></div>
              <div style={{ flex: 1 }}><label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 6 }}>Email</label><input className="inp" defaultValue="arjun@example.com" /></div>
            </div>
            <div style={{ display: "flex", gap: 14, marginBottom: 20 }}>
              <div style={{ flex: 1 }}><label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 6 }}>Phone Number</label><input className="inp" defaultValue="+91 98765 43210" /></div>
              <div style={{ flex: 1 }}><label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 6 }}>Target Exam</label><input className="inp" defaultValue="JEE Advanced 2026" /></div>
            </div>
            <button className="btn btn-primary"><Ic name="check" size={14} color="#fff" />Save Changes</button>
          </div>
        </div>
      )}

      {tab === "notifications" && (
        <div className="card" style={{ padding: "24px 28px" }}>
          <h2 style={{ fontSize: 15.5, fontWeight: 700, color: C.textPrimary, marginBottom: 20 }}>Notification Preferences</h2>
          {[
            { k: "sms", label: "SMS Reminders", desc: "Study session reminders via SMS (phone must be linked)" },
            { k: "email", label: "Email Alerts", desc: "Daily digest and performance reports" },
            { k: "focus", label: "Focus Notifications", desc: "Break reminders and flow state alerts" },
            { k: "weekly", label: "Weekly Reports", desc: "Performance summary every Sunday" },
          ].map(n => (
            <div key={n.k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${C.border}` }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.textPrimary }}>{n.label}</div>
                <div style={{ fontSize: 12.5, color: C.textSecondary, marginTop: 2 }}>{n.desc}</div>
              </div>
              <Toggle on={toggles[n.k]} onToggle={() => setToggles(t => ({ ...t, [n.k]: !t[n.k] }))} />
            </div>
          ))}
        </div>
      )}

      {tab === "theme" && (
        <div className="card" style={{ padding: "24px 28px" }}>
          <h2 style={{ fontSize: 15.5, fontWeight: 700, color: C.textPrimary, marginBottom: 20 }}>Colour Palette</h2>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {[
              { name: "Terracotta", colors: [C.primary, C.secondary, C.accent, C.dark], active: true },
              { name: "Ocean Deep", colors: ["#1e40af", "#3b82f6", "#bfdbfe", "#1e3a5f"], active: false },
              { name: "Forest", colors: ["#166534", "#22c55e", "#bbf7d0", "#14532d"], active: false },
              { name: "Obsidian", colors: ["#1a1a2e", "#16213e", "#e2e8f0", "#0f3460"], active: false },
            ].map((theme, i) => (
              <div key={i} style={{ padding: "14px 18px", borderRadius: 14, border: `2px solid ${theme.active ? C.primary : C.border}`, cursor: "pointer", background: theme.active ? C.primary + "06" : "#fff", minWidth: 140 }}>
                <div style={{ display: "flex", gap: 5, marginBottom: 9 }}>
                  {theme.colors.map((c, j) => <div key={j} style={{ width: 20, height: 20, borderRadius: 5, background: c }} />)}
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: theme.active ? C.primary : C.textSecondary }}>{theme.name}</div>
                {theme.active && <div style={{ fontSize: 11, color: C.primary, marginTop: 3 }}>✓ Active</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// AUTH PAGES
// ═══════════════════════════════════════════════════════
const SignUpPage = ({ navigate }) => {
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.trim() || !/^\+?[\d\s\-]{8,}$/.test(form.phone)) e.phone = "Valid phone required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => { if (validate()) navigate("otp"); };

  return (
    <div style={{ minHeight: "100vh", background: C.dark, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 30% 50%,${C.primary}30 0%,transparent 55%)` }} />
      <div style={{ position: "absolute", top: "15%", right: "10%", width: 320, height: 320, borderRadius: "50%", background: C.secondary + "12", filter: "blur(60px)" }} />

      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 480 }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center", marginBottom: 32 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: C.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Ic name="brain" size={22} color="#fff" />
          </div>
          <span className="pf" style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>Neurix</span>
        </div>

        <div className="auth-card">
          <h2 className="pf" style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary, marginBottom: 6 }}>Create your account</h2>
          <p style={{ fontSize: 14, color: C.textSecondary, marginBottom: 28 }}>Start your AI-powered study journey today.</p>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 7 }}>Full Name</label>
              <input className="inp" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Arjun Kumar" />
              {errors.name && <p style={{ fontSize: 12, color: C.primary, marginTop: 4 }}>{errors.name}</p>}
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 7 }}>Phone Number</label>
              <input className="inp" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+91 98765 43210" />
              {errors.phone && <p style={{ fontSize: 12, color: C.primary, marginTop: 4 }}>{errors.phone}</p>}
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 7 }}>Email Address</label>
              <input className="inp" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="arjun@example.com" />
              {errors.email && <p style={{ fontSize: 12, color: C.primary, marginTop: 4 }}>{errors.email}</p>}
            </div>
            <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: "13px", fontSize: 15, marginTop: 6 }} onClick={submit}>
              <Ic name="phone" size={15} color="#fff" />Send OTP
            </button>
            <p style={{ textAlign: "center", fontSize: 13, color: C.textSecondary }}>
              Already have an account?{" "}
              <span style={{ color: C.primary, fontWeight: 600, cursor: "pointer" }} onClick={() => navigate("login")}>Log in</span>
            </p>
          </div>
        </div>
        <p style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
          By signing up you agree to Neurix's Terms of Service & Privacy Policy.
        </p>
      </div>
    </div>
  );
};

const OtpPage = ({ navigate }) => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(59);
  const [canResend, setCanResend] = useState(false);
  const refs = Array.from({ length: 6 }, () => useRef(null));

  useEffect(() => {
    if (timer === 0) { setCanResend(true); return; }
    const t = setTimeout(() => setTimer(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timer]);

  const handleInput = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[i] = val;
    setOtp(next);
    if (val && i < 5) refs[i + 1].current?.focus();
  };

  const handleKey = (i, e) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) refs[i - 1].current?.focus();
  };

  const filled = otp.every(d => d !== "");

  return (
    <div style={{ minHeight: "100vh", background: C.dark, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 70% 50%,${C.primary}28 0%,transparent 55%)` }} />
      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 440 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center", marginBottom: 32 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: C.primary, display: "flex", alignItems: "center", justifyContent: "center" }}><Ic name="brain" size={22} color="#fff" /></div>
          <span className="pf" style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>Neurix</span>
        </div>
        <div className="auth-card" style={{ textAlign: "center" }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: C.primary + "14", border: `1px solid ${C.primary}28`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <Ic name="phone" size={24} color={C.primary} />
          </div>
          <h2 className="pf" style={{ fontSize: 24, fontWeight: 700, color: C.textPrimary, marginBottom: 6 }}>Verify your number</h2>
          <p style={{ fontSize: 14, color: C.textSecondary, marginBottom: 28 }}>We sent a 6-digit code to <strong>+91 98765 43210</strong></p>

          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 24 }}>
            {otp.map((d, i) => (
              <input key={i} ref={refs[i]} className="otp-input" maxLength={1} value={d}
                onChange={e => handleInput(i, e.target.value)}
                onKeyDown={e => handleKey(i, e)}
                style={{ borderColor: d ? C.primary : C.border, background: d ? C.primary + "0a" : "#fff" }} />
            ))}
          </div>

          <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: "13px", fontSize: 15, marginBottom: 16, opacity: filled ? 1 : 0.5, cursor: filled ? "pointer" : "not-allowed", background: C.primary, color: "#fff", border: "none", borderRadius: 10, fontFamily: "inherit", display: "flex", alignItems: "center", gap: 7, fontWeight: 600 }}
            onClick={() => navigate("goalSetup")} disabled={!filled}>
            <Ic name="check" size={15} color="#fff" />Verify & Continue
          </button>

          <div style={{ fontSize: 13.5, color: C.textSecondary }}>
            {canResend ? (
              <span style={{ color: C.primary, fontWeight: 600, cursor: "pointer" }} onClick={() => { setTimer(59); setCanResend(false); setOtp(["", "", "", "", "", ""]); }}>
                Resend OTP
              </span>
            ) : (
              <>Resend in <strong style={{ color: C.textPrimary }}>0:{String(timer).padStart(2, "0")}</strong></>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const LoginPage = ({ navigate }) => {
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState("phone");

  return (
    <div style={{ minHeight: "100vh", background: C.dark, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 60%,${C.secondary}22 0%,transparent 55%)` }} />
      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 440 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center", marginBottom: 32 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: C.primary, display: "flex", alignItems: "center", justifyContent: "center" }}><Ic name="brain" size={22} color="#fff" /></div>
          <span className="pf" style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>Neurix</span>
        </div>
        <div className="auth-card">
          <h2 className="pf" style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary, marginBottom: 6 }}>Welcome back</h2>
          <p style={{ fontSize: 14, color: C.textSecondary, marginBottom: 24 }}>Sign in to continue your learning journey.</p>

          <div style={{ display: "flex", gap: 6, background: C.accent + "55", padding: 4, borderRadius: 10, marginBottom: 22 }}>
            <button className={`tab-btn${mode === "phone" ? " active" : ""}`} onClick={() => setMode("phone")} style={{ flex: 1 }}>Phone</button>
            <button className={`tab-btn${mode === "email" ? " active" : ""}`} onClick={() => setMode("email")} style={{ flex: 1 }}>Email</button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {mode === "phone" ? (
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 7 }}>Phone Number</label>
                <input className="inp" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" />
              </div>
            ) : (
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 7 }}>Email Address</label>
                <input className="inp" value={phone} onChange={e => setPhone(e.target.value)} placeholder="arjun@example.com" />
              </div>
            )}
            <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: "13px", fontSize: 15 }} onClick={() => navigate("otp")}>
              <Ic name="phone" size={15} color="#fff" />
              {mode === "phone" ? "Send OTP" : "Send Magic Link"}
            </button>
            <div className="divider" />
            <p style={{ textAlign: "center", fontSize: 13, color: C.textSecondary }}>
              Don't have an account?{" "}
              <span style={{ color: C.primary, fontWeight: 600, cursor: "pointer" }} onClick={() => navigate("signup")}>Sign up free</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// ONBOARDING PAGES
// ═══════════════════════════════════════════════════════
const GoalSetupPage = ({ navigate }) => {
  const [selected, setSelected] = useState("JEE Advanced");
  const [date, setDate] = useState("2026-05-24");
  const goals = ["JEE Advanced", "NEET", "UPSC", "CAT", "GATE", "Custom Goal"];

  return (
    <div style={{ minHeight: "100vh", background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 620 }}>
        {/* Step indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 36, justifyContent: "center" }}>
          {["Goal", "Study Capacity", "Subjects"].map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: i === 0 ? C.primary : C.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: i === 0 ? "#fff" : C.textMuted }}>{i + 1}</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: i === 0 ? C.textPrimary : C.textMuted }}>{s}</span>
              {i < 2 && <div style={{ width: 32, height: 2, background: C.border }} />}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center", marginBottom: 28 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: C.primary, display: "flex", alignItems: "center", justifyContent: "center" }}><Ic name="brain" size={20} color="#fff" /></div>
          <span className="pf" style={{ fontSize: 22, fontWeight: 700, color: C.textPrimary }}>Neurix</span>
        </div>

        <div className="card" style={{ padding: "36px 40px" }}>
          <h2 className="pf" style={{ fontSize: 24, fontWeight: 700, color: C.textPrimary, marginBottom: 6 }}>What's your goal?</h2>
          <p style={{ fontSize: 14, color: C.textSecondary, marginBottom: 24 }}>Select your exam or learning objective so we can personalise your plan.</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 24 }}>
            {goals.map(g => (
              <div key={g} onClick={() => setSelected(g)}
                style={{ padding: "16px 14px", borderRadius: 12, border: `2px solid ${selected === g ? C.primary : C.border}`, background: selected === g ? C.primary + "0a" : "#fff", cursor: "pointer", textAlign: "center", transition: "all 0.18s" }}>
                <div style={{ fontSize: 20, marginBottom: 6 }}>{g === "JEE Advanced" ? "⚗️" : g === "NEET" ? "🏥" : g === "UPSC" ? "🏛️" : g === "CAT" ? "📊" : g === "GATE" ? "⚙️" : "🎯"}</div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: selected === g ? C.primary : C.textPrimary }}>{g}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 7 }}>Target Exam Date</label>
              <input className="inp" type="date" value={date} onChange={e => setDate(e.target.value)} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, display: "block", marginBottom: 7 }}>Syllabus Coverage</label>
              <select className="inp" style={{ cursor: "pointer" }}>
                <option>Just started (0–25%)</option>
                <option>Moderate (25–50%)</option>
                <option selected>Halfway (50–75%)</option>
                <option>Almost done (75–100%)</option>
              </select>
            </div>
          </div>

          <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: "13px", fontSize: 15 }} onClick={() => navigate("dashboard")}>
            Continue <Ic name="arrowR" size={16} color="#fff" />
          </button>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// LANDING PAGE
// ═══════════════════════════════════════════════════════
const LandingPage = ({ navigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [videoModal, setVideoModal] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const TESTIMONIALS = [
    { name: "Priya Sharma", role: "JEE Aspirant", text: "Neurix completely changed how I study. My focus sessions improved by 60% in just 3 weeks.", avatar: "PS" },
    { name: "Rahul Mehta", role: "NEET Student", text: "The brain load tracker helped me avoid burnout during my most intense prep months.", avatar: "RM" },
    { name: "Ananya Singh", role: "UPSC Candidate", text: "The AI advisor gives recommendations that actually work. It's like having a personal coach.", avatar: "AS" },
  ];

  return (
    <div style={{ background: C.dark, color: "#fff", overflowX: "hidden" }}>
      {/* Fixed Navbar */}
      <nav className="landing-nav">
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px", height: 68, display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: C.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Ic name="brain" size={18} color="#fff" />
            </div>
            <span className="pf" style={{ fontSize: 19, fontWeight: 700, color: "#fff" }}>Neurix</span>
          </div>
          <div style={{ flex: 1 }} />
          {/* Desktop links */}
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            <span className="lnav-link" onClick={() => scrollTo("features")}>Features</span>
            <span className="lnav-link" onClick={() => scrollTo("how-it-works")}>How It Works</span>
            <span className="lnav-link" onClick={() => scrollTo("pricing")}>Pricing</span>
            <span className="lnav-link" onClick={() => scrollTo("testimonials")}>Reviews</span>
          </div>
          <div style={{ display: "flex", gap: 10, marginLeft: 20 }}>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate("login")} style={{ color: "rgba(255,255,255,0.8)", borderColor: "rgba(255,255,255,0.2)" }}>Log In</button>
            <button className="btn btn-primary btn-sm" onClick={() => navigate("signup")}>Get Started Free</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "120px 24px 80px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 30%,${C.primary}40 0%,transparent 60%)` }} />
        <div style={{ position: "absolute", top: "20%", left: "5%", width: 400, height: 400, borderRadius: "50%", background: C.secondary + "0c", filter: "blur(80px)" }} />
        <div style={{ position: "absolute", bottom: "20%", right: "5%", width: 300, height: 300, borderRadius: "50%", background: C.accent + "08", filter: "blur(60px)" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 780 }} className="fade-up">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 18px", borderRadius: 20, background: C.primary + "28", border: `1px solid ${C.primary}45`, marginBottom: 28 }}>
            <span style={{ fontSize: 14 }}>🧠</span>
            <span style={{ fontSize: 13.5, fontWeight: 600, color: C.accent }}>AI-Powered Cognitive Learning Platform</span>
          </div>
          <h1 className="pf" style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.12, marginBottom: 22, letterSpacing: "-1px" }}>
            Optimize Your Brain.<br /><span style={{ color: C.accent }}>Master Your Studies.</span>
          </h1>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.62)", maxWidth: 540, margin: "0 auto 40px", lineHeight: 1.75 }}>
            Neurix uses adaptive AI to build personalized study plans based on your cognitive patterns, sleep data, and exam timeline.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn btn-primary" style={{ padding: "14px 36px", fontSize: 16 }} onClick={() => navigate("signup")}>
              Start Free — No card needed <Ic name="arrowR" size={16} color="#fff" />
            </button>
            <button className="btn" style={{ padding: "14px 28px", fontSize: 16, background: "rgba(255,255,255,0.08)", color: "#fff", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10 }}
              onClick={() => setVideoModal(true)}>
              <Ic name="play" size={16} color="#fff" />Watch Demo
            </button>
            <button className="btn" style={{ padding: "14px 28px", fontSize: 16, background: "transparent", color: C.accent, border: `1px solid ${C.accent}40`, borderRadius: 10 }}
              onClick={() => scrollTo("features")}>
              Explore Features
            </button>
          </div>
          <div style={{ marginTop: 52, display: "flex", justifyContent: "center", gap: 36 }}>
            {[["10K+", "Students"], ["94%", "Exam Success Rate"], ["42%", "Focus Improvement"]].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div className="pf" style={{ fontSize: 28, fontWeight: 700, color: "#fff" }}>{s[0]}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 3 }}>{s[1]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: "100px 24px", maxWidth: 1160, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontSize: 12.5, fontWeight: 700, color: C.accent, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 14 }}>Powered by AI</p>
          <h2 className="pf" style={{ fontSize: 42, fontWeight: 700, marginBottom: 14 }}>Everything you need to excel</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.55)", maxWidth: 480, margin: "0 auto" }}>A complete cognitive study platform, not just a planner.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
          {[
            { icon: "target", title: "Adaptive Planner", text: "AI reshapes your study plan in real-time based on performance, fatigue, and available time. No more rigid schedules that fall apart.", color: C.primary },
            { icon: "brain", title: "Brain Load Tracking", text: "Monitor your cognitive capacity using session data, sleep patterns, and task complexity to prevent burnout before it happens.", color: C.secondary },
            { icon: "trending", title: "Predictive Exam Readiness", text: "See your real-time probability of success. Adjust your variables and watch your predicted score change instantly.", color: C.accent },
            { icon: "zap", title: "Focus Intelligence", text: "Identify your peak performance windows, eliminate decision fatigue, and build laser-sharp focus sessions using Pomodoro or Deep Work.", color: C.success },
          ].map((f, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 18, padding: "28px 30px", border: "1px solid rgba(255,255,255,0.07)", transition: "background 0.2s", cursor: "pointer" }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.07)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.04)"}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: f.color + "28", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
                <Ic name={f.icon} size={22} color={f.color} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{f.title}</h3>
              <p style={{ fontSize: 14.5, color: "rgba(255,255,255,0.55)", lineHeight: 1.7 }}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" style={{ padding: "100px 24px", background: "rgba(255,255,255,0.03)", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: 12.5, fontWeight: 700, color: C.accent, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 14 }}>Simple Process</p>
          <h2 className="pf" style={{ fontSize: 42, fontWeight: 700, marginBottom: 14 }}>How Neurix Works</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.55)", marginBottom: 60 }}>Get started in minutes, not hours.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {[
              { step: "01", icon: "graduate", title: "Set Your Goal", text: "Define your exam, target date, and current syllabus coverage." },
              { step: "02", icon: "book", title: "Add Subjects", text: "Input your subjects, topics, and let AI estimate difficulty." },
              { step: "03", icon: "brain", title: "AI Builds Plan", text: "Neurix generates a personalized cognitive study schedule." },
              { step: "04", icon: "trending", title: "Track & Adapt", text: "Monitor your performance and let the plan evolve with you." },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: C.primary, letterSpacing: "1px", marginBottom: 14 }}>{s.step}</div>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: C.primary + "22", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <Ic name={s.icon} size={24} color={C.accent} />
                </div>
                <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{s.title}</h4>
                <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <h2 className="pf" style={{ fontSize: 42, fontWeight: 700, marginBottom: 14 }}>Loved by students</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)" }}>Real results from real learners.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 18, padding: "28px 26px", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                {[...Array(5)].map((_, j) => <Ic key={j} name="star" size={14} color={C.accent} />)}
              </div>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.75)", lineHeight: 1.7, marginBottom: 20 }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg,${C.primary},${C.secondary})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{t.avatar}</span>
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{t.name}</div>
                  <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.45)" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ padding: "100px 24px", background: "rgba(255,255,255,0.03)", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <h2 className="pf" style={{ fontSize: 42, fontWeight: 700, marginBottom: 14 }}>Simple Pricing</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", marginBottom: 52 }}>Start free, upgrade when ready.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              { name: "Free", price: "₹0", period: "forever", features: ["3 subjects", "Basic planner", "Focus timer", "7-day analytics"], cta: "Get Started", primary: false },
              { name: "Pro", price: "₹499", period: "/month", features: ["Unlimited subjects", "AI planner", "Brain load tracking", "Full analytics", "Exam simulator", "AI Advisor chat"], cta: "Start Pro Trial", primary: true },
              { name: "Elite", price: "₹999", period: "/month", features: ["Everything in Pro", "1-on-1 AI coaching", "Parent dashboard", "Priority support", "Custom AI models"], cta: "Go Elite", primary: false },
            ].map((plan, i) => (
              <div key={i} style={{ background: plan.primary ? C.primary : "rgba(255,255,255,0.05)", borderRadius: 20, padding: "32px 28px", border: plan.primary ? "none" : "1px solid rgba(255,255,255,0.08)", position: "relative" }}>
                {plan.primary && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: C.accent, color: C.dark, fontSize: 12, fontWeight: 700, padding: "4px 16px", borderRadius: 20 }}>Most Popular</div>}
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{plan.name}</h3>
                <div style={{ marginBottom: 24 }}><span className="pf" style={{ fontSize: 38, fontWeight: 800 }}>{plan.price}</span><span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)" }}>{plan.period}</span></div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28, textAlign: "left" }}>
                  {plan.features.map((f, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                      <Ic name="check" size={14} color={plan.primary ? "rgba(255,255,255,0.9)" : C.accent} />
                      <span style={{ fontSize: 14, color: plan.primary ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.62)" }}>{f}</span>
                    </div>
                  ))}
                </div>
                <button className="btn" style={{ width: "100%", justifyContent: "center", padding: "12px", background: plan.primary ? "rgba(255,255,255,0.15)" : C.primary, color: "#fff", border: "none", fontSize: 14.5, fontWeight: 600, borderRadius: 10, cursor: "pointer" }}
                  onClick={() => navigate("signup")}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "100px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 50%,${C.primary}30 0%,transparent 60%)` }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <h2 className="pf" style={{ fontSize: 46, fontWeight: 800, marginBottom: 18 }}>Ready to transform<br />how you study?</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.55)", marginBottom: 36 }}>Join 10,000+ students already using Neurix.</p>
          <button className="btn btn-primary" style={{ padding: "16px 52px", fontSize: 17 }} onClick={() => navigate("signup")}>
            Get Started Free <Ic name="arrowR" size={17} color="#fff" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "40px 24px", maxWidth: 1160, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: C.primary, display: "flex", alignItems: "center", justifyContent: "center" }}><Ic name="brain" size={15} color="#fff" /></div>
            <span className="pf" style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>Neurix</span>
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy", "Terms", "Support", "About"].map(l => (
              <span key={l} style={{ fontSize: 13.5, color: "rgba(255,255,255,0.45)", cursor: "pointer", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#fff"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.45)"}>{l}</span>
            ))}
          </div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }}>© 2026 Neurix. All rights reserved.</div>
        </div>
      </footer>

      {/* Video Modal */}
      {videoModal && (
        <div className="modal-overlay" onClick={() => setVideoModal(false)}>
          <div style={{ background: C.dark, borderRadius: 20, padding: 32, maxWidth: 600, width: "90%", textAlign: "center", border: "1px solid rgba(255,255,255,0.12)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: "#fff" }}>Product Demo</h3>
              <button onClick={() => setVideoModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.6)" }}><Ic name="x" size={20} /></button>
            </div>
            <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 14, height: 280, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ width: 60, height: 60, borderRadius: "50%", background: C.primary, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, cursor: "pointer" }}>
                <Ic name="play" size={24} color="#fff" />
              </div>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)" }}>Demo video · 2:34</p>
            </div>
            <button className="btn btn-primary" style={{ marginTop: 20, padding: "12px 32px" }} onClick={() => { setVideoModal(false); navigate("signup"); }}>
              Try Neurix Free <Ic name="arrowR" size={15} color="#fff" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// APP SHELL
// ═══════════════════════════════════════════════════════
const APP_PAGES = {
  dashboard: DashboardPage,
  planner:   PlannerPage,
  focus:     FocusModePage,
  analytics: AnalyticsPage,
  sims:      SimsPage,
  ai:        AiAdvisorPage,
  settings:  SettingsPage,
};

const PUBLIC_PAGES = new Set(["landing", "signup", "otp", "login", "goalSetup"]);

export default function App() {
  const [page, setPage] = useState("landing");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [notifIdx, setNotifIdx] = useState(0);

  // Push notification system — fires when entering dashboard
  useEffect(() => {
    if (page === "dashboard") {
      let i = 0;
      const fire = () => {
        if (i >= NOTIFICATIONS.length) return;
        const notif = { ...NOTIFICATIONS[i], uid: Date.now() + i };
        setNotifications(n => [...n, notif]);
        i++;
        if (i < NOTIFICATIONS.length) setTimeout(fire, 4200);
      };
      const t = setTimeout(fire, 1200);
      return () => clearTimeout(t);
    }
  }, [page]);

  const dismissNotif = useCallback((uid) => {
    setNotifications(n => n.filter(x => x.uid !== uid));
  }, []);

  const navigate = useCallback((target) => {
    setPage(target);
    window.scrollTo(0, 0);
  }, []);

  const isPublic = PUBLIC_PAGES.has(page);

  // Render public pages
  if (page === "landing") return (<><style>{GLOBAL_CSS}</style><LandingPage navigate={navigate} /></>);
  if (page === "signup")  return (<><style>{GLOBAL_CSS}</style><SignUpPage navigate={navigate} /></>);
  if (page === "otp")     return (<><style>{GLOBAL_CSS}</style><OtpPage navigate={navigate} /></>);
  if (page === "login")   return (<><style>{GLOBAL_CSS}</style><LoginPage navigate={navigate} /></>);
  if (page === "goalSetup") return (<><style>{GLOBAL_CSS}</style><GoalSetupPage navigate={navigate} /></>);

  // Render app shell
  const PageComponent = APP_PAGES[page] || DashboardPage;
  const showInsightPanel = page !== "focus" && page !== "ai";

  return (
    <>
      <style>{GLOBAL_CSS}</style>

      {/* Push notifications */}
      <div style={{ position: "fixed", top: 80, right: 24, zIndex: 1000, display: "flex", flexDirection: "column", gap: 10 }}>
        {notifications.map(n => (
          <PushNotification key={n.uid} notif={n} onClose={() => dismissNotif(n.uid)} />
        ))}
      </div>

      <div style={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar collapsed={sidebarCollapsed} active={page} setActive={navigate} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          <AppNavbar navigate={navigate} onToggleSidebar={() => setSidebarCollapsed(c => !c)} currentPage={page} />
          <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
            <div style={{ flex: 1, overflowY: "auto" }}>
              <PageComponent navigate={navigate} />
            </div>
            {showInsightPanel && <InsightPanel navigate={navigate} />}
          </div>
        </div>
      </div>
    </>
  );
}
