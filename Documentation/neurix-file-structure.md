# Neurix – Complete File Structure

neurix/
├── public/
│   ├── favicon.ico
│   ├── logo.svg
│   └── manifest.json
│
├── src/
│   ├── main.tsx                          # React entry point
│   ├── App.tsx                           # Root router/shell
│   │
│   ├── constants/
│   │   ├── colors.ts                     # Palette: #8F4138, #B28A67, etc.
│   │   ├── routes.ts                     # Route name constants
│   │   └── searchIndex.ts                # Searchable content index
│   │
│   ├── styles/
│   │   ├── global.css                    # Reset, scrollbar, animations
│   │   ├── fonts.css                     # Playfair Display + DM Sans imports
│   │   ├── components.css                # Shared class utilities
│   │   └── theme.css                     # CSS variables from palette
│   │
│   ├── components/
│   │   │
│   │   ├── layout/
│   │   │   ├── AppShell.tsx              # Sidebar + Navbar + Content wrapper
│   │   │   ├── Sidebar.tsx               # Collapsible left nav (240px / 72px)
│   │   │   ├── Navbar.tsx                # Top bar with search, streak, avatar
│   │   │   └── InsightPanel.tsx          # Right AI panel (300px)
│   │   │
│   │   ├── ui/
│   │   │   ├── Icon.tsx                  # All inline SVG icons
│   │   │   ├── Button.tsx                # btn, btn-primary, btn-ghost, btn-dark
│   │   │   ├── Input.tsx                 # Text input with focus styles
│   │   │   ├── Select.tsx                # Styled dropdown select
│   │   │   ├── Toggle.tsx                # On/off switch
│   │   │   ├── Badge.tsx                 # Colored status labels
│   │   │   ├── Card.tsx                  # Base card with optional hover
│   │   │   ├── Modal.tsx                 # Overlay + modal box
│   │   │   ├── Tabs.tsx                  # Tab bar component
│   │   │   ├── ProgressBar.tsx           # Animated fill bar
│   │   │   ├── Dropdown.tsx              # Floating dropdown menu
│   │   │   └── Tooltip.tsx               # Hover tooltip
│   │   │
│   │   ├── charts/
│   │   │   ├── SparkLine.tsx             # SVG sparkline with gradient fill
│   │   │   ├── BrainGauge.tsx            # Semicircle brain load gauge
│   │   │   ├── RadialProgress.tsx        # Full circle progress ring
│   │   │   └── BarChart.tsx              # Simple SVG bar chart
│   │   │
│   │   ├── dashboard/
│   │   │   ├── MetricCard.tsx            # KPI card (value, icon, trend)
│   │   │   ├── TaskCard.tsx              # Checkable study task row
│   │   │   ├── SubjectProgress.tsx       # Subject readiness row
│   │   │   └── RiskAlert.tsx             # Inline exam risk banner
│   │   │
│   │   ├── planner/
│   │   │   ├── WeeklyCalendar.tsx        # 7-day grid with task blocks
│   │   │   ├── PriorityQueue.tsx         # Ranked task list
│   │   │   ├── AiRecommendations.tsx     # Suggestion cards panel
│   │   │   └── AddTaskModal.tsx          # Full modal form for new tasks
│   │   │
│   │   ├── focus/
│   │   │   ├── TimerRing.tsx             # SVG countdown ring
│   │   │   ├── ModeSelector.tsx          # Pomodoro / Deep Work / Custom tabs
│   │   │   └── SessionStats.tsx          # Sessions done, flow score, time
│   │   │
│   │   ├── analytics/
│   │   │   ├── TrendChart.tsx            # 14-day line chart
│   │   │   ├── PeakHoursBar.tsx          # Time-of-day performance bars
│   │   │   ├── SubjectBreakdown.tsx      # Per-subject performance grid
│   │   │   ├── FlowStateCard.tsx         # Flow analysis insights
│   │   │   └── RiskMeter.tsx             # Per-subject risk gauge
│   │   │
│   │   ├── simulator/
│   │   │   ├── SliderControl.tsx         # Labeled range slider
│   │   │   ├── ReadinessGauge.tsx        # Big circular readiness score
│   │   │   └── SubjectForecast.tsx       # Per-subject prediction bars
│   │   │
│   │   ├── ai/
│   │   │   ├── ChatBubble.tsx            # AI and user message bubbles
│   │   │   ├── TypingIndicator.tsx       # Animated dots
│   │   │   └── SuggestionChips.tsx       # Quick-question pill buttons
│   │   │
│   │   ├── notifications/
│   │   │   ├── PushNotification.tsx      # Slide-in toast banner
│   │   │   └── NotificationQueue.tsx     # Stacked notification manager
│   │   │
│   │   └── search/
│   │       ├── SearchBar.tsx             # Input + live results dropdown
│   │       └── SearchResults.tsx         # Categorised result items
│   │
│   ├── pages/
│   │   │
│   │   ├── public/
│   │   │   ├── LandingPage.tsx           # Hero, Features, How It Works,
│   │   │   │                             #   Testimonials, Pricing, Footer
│   │   │   └── AboutPage.tsx             # Science / infographic-style page
│   │   │
│   │   ├── auth/
│   │   │   ├── SignUpPage.tsx            # Name + Phone + Email → OTP
│   │   │   ├── OtpVerificationPage.tsx   # 6-digit OTP + countdown + resend
│   │   │   └── LoginPage.tsx             # Phone or Email tab + OTP
│   │   │
│   │   ├── onboarding/
│   │   │   ├── GoalSetupPage.tsx         # Exam goal + date + coverage
│   │   │   ├── StudyCapacityPage.tsx     # Hours, sleep window, availability
│   │   │   └── SubjectSetupPage.tsx      # Add subjects, topics, difficulty
│   │   │
│   │   └── app/
│   │       ├── DashboardPage.tsx         # Neuro Dashboard (main)
│   │       ├── PlannerPage.tsx           # AI Study Planner
│   │       ├── FocusModePage.tsx         # Timer + flow mode
│   │       ├── AnalyticsPage.tsx         # Neuro Analytics + tabs
│   │       ├── FlowStatePage.tsx         # Flow state analysis
│   │       ├── RiskDashboardPage.tsx     # Academic risk metrics
│   │       ├── ExamSimulatorPage.tsx     # Readiness simulator sliders
│   │       ├── TransformationPage.tsx    # 90-day projection curve
│   │       ├── AiAdvisorPage.tsx         # Chat interface
│   │       └── SettingsPage.tsx          # Profile, notifications, theme
│   │
│   ├── hooks/
│   │   ├── useNavigate.ts                # Internal page navigation
│   │   ├── useTimer.ts                   # Focus countdown logic
│   │   ├── useSearch.ts                  # Search filtering + results
│   │   ├── usePushNotifications.ts       # Notification queue manager
│   │   ├── useLocalStorage.ts            # Persistent state helper
│   │   └── useDebounce.ts                # Debounce for search input
│   │
│   ├── context/
│   │   ├── AppContext.tsx                # Global state (page, user, tasks)
│   │   ├── ThemeContext.tsx              # Active colour palette
│   │   └── NotificationContext.tsx       # Push notification state
│   │
│   ├── types/
│   │   ├── user.ts                       # User, Profile, PlanType
│   │   ├── task.ts                       # Task, Subject, Priority, Difficulty
│   │   ├── analytics.ts                  # MetricData, ChartPoint, FlowSession
│   │   ├── notification.ts               # PushNotif, NotifType
│   │   └── navigation.ts                 # PageId, NavItem
│   │
│   └── utils/
│       ├── formatTime.ts                 # 25:00 countdown formatter
│       ├── calcReadiness.ts              # Exam readiness formula
│       ├── calcBrainLoad.ts              # Cognitive load algorithm
│       └── searchFilter.ts               # Fuzzy search across index
│
├── index.html                            # Vite HTML entry
├── vite.config.ts                        # Vite + React config
├── tailwind.config.ts                    # Tailwind with palette tokens
├── postcss.config.mjs                    # PostCSS setup
├── tsconfig.json                         # TypeScript config
├── tsconfig.node.json                    # Node TS config for Vite
├── package.json                          # Dependencies
├── .env.example                          # Environment variable template
├── .gitignore
└── README.md


## package.json – Core Dependencies

{
  "name": "neurix",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext ts,tsx"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.0",
    "recharts": "^2.12.0",
    "lucide-react": "^0.383.0",
    "clsx": "^2.1.1",
    "date-fns": "^3.6.0",
    "zustand": "^4.5.4",
    "react-hot-toast": "^2.4.1",
    "@radix-ui/react-dialog": "^1.1.1",
    "@radix-ui/react-slider": "^1.2.0",
    "@radix-ui/react-switch": "^1.1.0",
    "@radix-ui/react-dropdown-menu": "^2.1.1",
    "@radix-ui/react-tabs": "^1.1.0",
    "@radix-ui/react-tooltip": "^1.1.2"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.40",
    "tailwindcss": "^3.4.7",
    "typescript": "^5.5.3",
    "vite": "^5.3.4",
    "eslint": "^9.7.0"
  }
}


## .env.example

VITE_APP_NAME=Neurix
VITE_API_BASE_URL=https://api.neurix.app/v1
VITE_OTP_EXPIRY_SECONDS=59
VITE_PUSH_NOTIF_DELAY_MS=1200
VITE_STREAK_DAYS=14


## Routing Map (react-router-dom v6)

/                        →  LandingPage          (public)
/about                   →  AboutPage            (public)
/signup                  →  SignUpPage           (public)
/verify                  →  OtpVerificationPage  (public)
/login                   →  LoginPage            (public)
/onboarding/goal         →  GoalSetupPage        (semi-protected)
/onboarding/capacity     →  StudyCapacityPage    (semi-protected)
/onboarding/subjects     →  SubjectSetupPage     (semi-protected)
/app/dashboard           →  DashboardPage        (protected)
/app/planner             →  PlannerPage          (protected)
/app/focus               →  FocusModePage        (protected)
/app/analytics           →  AnalyticsPage        (protected)
/app/flow                →  FlowStatePage        (protected)
/app/risk                →  RiskDashboardPage    (protected)
/app/simulator           →  ExamSimulatorPage    (protected)
/app/transform           →  TransformationPage   (protected)
/app/advisor             →  AiAdvisorPage        (protected)
/app/settings            →  SettingsPage         (protected)


## Zustand Store Files

src/stores/
├── useUserStore.ts       # { name, phone, email, plan, avatar, isLoggedIn }
├── useTaskStore.ts       # { tasks[], addTask(), removeTask(), toggleDone() }
├── useStudyStore.ts      # { subjects[], studyHours, sleepHours, focusPct }
├── useTimerStore.ts      # { mode, seconds, running, sessions, start(), pause(), reset() }
├── useAnalyticsStore.ts  # { brainLoad[], focusHours[], completionRate[], peakHours[] }
└── useNotifStore.ts      # { queue[], push(notif), dismiss(uid), clearAll() }


## Colour Design Tokens (tailwind.config.ts)

theme.extend.colors = {
  primary:        '#8F4138',   // Deep terracotta – CTA, active states
  'primary-light':'#a8524a',   // Hover state for primary
  'primary-dark': '#6d2f28',   // Pressed / deep accent
  secondary:      '#B28A67',   // Warm sand – secondary elements
  accent:         '#D1BEA0',   // Parchment – backgrounds, ai bubbles
  dark:           '#4A3A2E',   // Espresso – sidebar, dark surfaces
  bg:             '#faf8f5',   // App background
  card:           '#ffffff',   // Card surface
  border:         '#e8e0d5',   // Subtle dividers
  'text-primary': '#2d1f18',
  'text-secondary':'#7a6456',
  'text-muted':   '#a89080',
}


## Component Count Summary

Layout components:       4
UI primitives:          12
Chart components:        4
Dashboard components:    4
Planner components:      4
Focus components:        3
Analytics components:    5
Simulator components:    3
AI components:           3
Notification components: 2
Search components:       2
─────────────────────────
Total components:       46

Pages:                  18  (3 public + 3 auth + 3 onboarding + 9 app)
Hooks:                   6
Context providers:       3
Type files:              5
Utility functions:       4
Zustand stores:          6
