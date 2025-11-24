import { type FormEvent, useMemo, useState } from 'react'
import {
  FiBarChart2,
  FiBell,
  FiBook,
  FiBriefcase,
  FiCalendar,
  FiChevronRight,
  FiCreditCard,
  FiDownload,
  FiHome,
  FiMapPin,
  FiMail,
  FiMoreHorizontal,
  FiPhone,
  FiPieChart,
  FiPlus,
  FiSearch,
  FiSend,
  FiSettings,
  FiTrendingUp,
  FiUser,
  FiUsers
} from 'react-icons/fi'
import {
  Area,
  AreaChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis
} from 'recharts'
import './App.css'

type TransactionType = 'incoming' | 'outgoing'
type TransactionFilter = 'all' | 'incoming' | 'outgoing'

type Transaction = {
  id: string
  entity: string
  date: string
  time: string
  channel: string
  amount: number
  category: string
  type: TransactionType
  status: 'Completed' | 'Pending'
}

type Card = {
  id: string
  label: string
  type: 'Credit' | 'Debit'
  number: string
  holder: string
  balance: number
  limit: number
  expiry: string
  color: string
}

type Contact = {
  id: string
  name: string
  tag: string
  avatar: string
}

type SecuritySettings = {
  twoFactor: boolean
  deviceAlerts: boolean
  biometric: boolean
}

type NotificationSettings = {
  spendAlerts: boolean
  productUpdates: boolean
  marketing: boolean
}

const NAV_LINKS = [
  { id: 'dashboard', label: 'Dashboard', icon: FiHome },
  { id: 'analytics', label: 'Analytics', icon: FiBarChart2 },
  { id: 'wallet', label: 'My Wallet', icon: FiCreditCard },
  { id: 'transactions', label: 'Transactions', icon: FiTrendingUp },
  { id: 'invest', label: 'Invest', icon: FiBriefcase },
  { id: 'account', label: 'Account', icon: FiUsers },
  { id: 'settings', label: 'Settings', icon: FiSettings }
]

const PAGE_SUBHEADINGS: Record<string, string> = {
  dashboard: 'Real-time health of your finances',
  analytics: 'Deep dive into performance and behaviors',
  wallet: 'Manage cards, bills, and daily spending',
  transactions: 'Monitor every move across your assets',
  invest: 'Track portfolio growth and opportunities',
  account: 'Personal data, verification, and security',
  settings: 'Tune notifications, preferences, and privacy'
}

const FINANCE_STATS = {
  monthly: [
    { label: 'May', value: 3100 },
    { label: 'Jun', value: 4200 },
    { label: 'Jul', value: 3900 },
    { label: 'Aug', value: 4600 },
    { label: 'Sep', value: 5054 },
    { label: 'Oct', value: 4800 }
  ],
  weekly: [
    { label: 'Mon', value: 920 },
    { label: 'Tue', value: 1150 },
    { label: 'Wed', value: 1030 },
    { label: 'Thu', value: 1400 },
    { label: 'Fri', value: 1320 },
    { label: 'Sat', value: 1210 },
    { label: 'Sun', value: 980 }
  ]
}

const ACTIVITY = [
  { name: 'Shopping', value: 40, fill: '#FFB4A2' },
  { name: 'Housing', value: 30, fill: '#9BD6FF' },
  { name: 'Travel', value: 15, fill: '#B39DDB' },
  { name: 'Health', value: 15, fill: '#FFD166' }
]

const CONTACTS: Contact[] = [
  { id: 'c1', name: 'Olivia Price', tag: 'olivia.price', avatar: 'OP' },
  { id: 'c2', name: 'Robert Mills', tag: 'robert.mills', avatar: 'RM' },
  { id: 'c3', name: 'Ashley Jones', tag: 'ashley.j', avatar: 'AJ' },
  { id: 'c4', name: 'Jacob Parks', tag: 'jacob.parks', avatar: 'JP' },
  { id: 'c5', name: 'Selina Gomez', tag: 'selinag', avatar: 'SG' }
]

const SAVINGS = [
  {
    id: 'sv1',
    name: 'Emergency',
    amount: 2459,
    goal: 3000,
    color: '#4F46E5'
  },
  {
    id: 'sv2',
    name: 'Vacation',
    amount: 1259,
    goal: 2500,
    color: '#F97316'
  },
  {
    id: 'sv3',
    name: 'Home Upgrade',
    amount: 1850,
    goal: 4000,
    color: '#0EA5E9'
  }
]

const ANALYTICS_KPIS = [
  { id: 'ak1', label: 'Avg. Spend / User', value: '$1,245', change: '+5.2%' },
  { id: 'ak2', label: 'Active Cards', value: '12,890', change: '+1.1%' },
  { id: 'ak3', label: 'Net Cash Flow', value: '$8,540', change: '+3.8%' },
  { id: 'ak4', label: 'Payment Success', value: '98.2%', change: '+0.3%' }
]

const CATEGORY_BREAKDOWN = [
  { id: 'cat1', label: 'Shopping & Lifestyle', amount: 1820, percent: 36, delta: '+8%' },
  { id: 'cat2', label: 'Housing & Utilities', amount: 1450, percent: 29, delta: '+2%' },
  { id: 'cat3', label: 'Travel & Mobility', amount: 820, percent: 16, delta: '-4%' },
  { id: 'cat4', label: 'Wellness & Health', amount: 690, percent: 14, delta: '+6%' }
]

const CHANNEL_PERFORMANCE = [
  { id: 'ch1', label: 'Mobile App', percent: 62 },
  { id: 'ch2', label: 'Web Banking', percent: 24 },
  { id: 'ch3', label: 'API / Partners', percent: 9 },
  { id: 'ch4', label: 'Branch / Other', percent: 5 }
]

const ANALYTICS_INSIGHTS = [
  'Income inflow rose for the fourth month in a row.',
  'High-value customers generate 58% of deposits.',
  'Subscription spend dropped 12% after alerts launched.',
  'Travel category volatility exceeds target threshold.'
]

const UPCOMING_BILLS = [
  { id: 'bill1', label: 'Rent - Downtown Loft', due: 'Mar 31', amount: 1850, status: 'Scheduled' },
  { id: 'bill2', label: 'Tesla Finance', due: 'Apr 02', amount: 640, status: 'Auto-pay' },
  { id: 'bill3', label: 'Adobe Creative Cloud', due: 'Apr 05', amount: 59, status: 'Pending' }
]

const INVEST_TRENDS = [
  { label: 'May', value: 29800 },
  { label: 'Jun', value: 31200 },
  { label: 'Jul', value: 33450 },
  { label: 'Aug', value: 35210 },
  { label: 'Sep', value: 38100 },
  { label: 'Oct', value: 40240 },
  { label: 'Nov', value: 42850 }
]

const INVEST_SUMMARY = {
  totalValue: 42850,
  change: '+6.8%',
  risk: 'Balanced',
  yield: '4.1% APY'
}

const INVEST_POSITIONS = [
  { id: 'iv1', asset: 'Growth Basket', type: 'ETF', allocation: 32, value: 13720, change: '+2.4%' },
  { id: 'iv2', asset: 'Green Energy', type: 'Fund', allocation: 18, value: 7720, change: '+4.2%' },
  { id: 'iv3', asset: 'Stable Income', type: 'Bond', allocation: 22, value: 9430, change: '+0.8%' },
  { id: 'iv4', asset: 'Crypto Edge', type: 'Digital', allocation: 8, value: 3460, change: '-1.3%' },
  { id: 'iv5', asset: 'Private Credit', type: 'Alt', allocation: 20, value: 8520, change: '+1.1%' }
]

const ACCOUNT_PROFILE = {
  tier: 'Premium',
  customerId: 'FND-20931',
  email: 'danver.young@funder.com',
  phone: '+1 (424) 555-1098',
  address: '412 Pacific Street, San Francisco, CA',
  residency: 'United States',
  kycLevel: 'Level 3 • Verified'
}

const AVAILABLE_CURRENCIES = ['USD', 'EUR', 'GBP', 'CAD']

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    entity: 'Steam Wallet',
    date: '2025-03-27',
    time: '02:30',
    channel: 'Entertainment',
    amount: 25,
    category: 'Gaming',
    type: 'outgoing',
    status: 'Completed'
  },
  {
    id: 't2',
    entity: 'Denver Suginon',
    date: '2025-03-30',
    time: '10:22',
    channel: 'Transfer',
    amount: 35,
    category: 'Friends',
    type: 'incoming',
    status: 'Completed'
  },
  {
    id: 't3',
    entity: 'Apple Macbook Pro',
    date: '2025-03-29',
    time: '20:26',
    channel: 'Shopping',
    amount: 65,
    category: 'Work',
    type: 'outgoing',
    status: 'Completed'
  },
  {
    id: 't4',
    entity: 'Spotify Premium',
    date: '2025-03-25',
    time: '07:12',
    channel: 'Subscription',
    amount: 12,
    category: 'Media',
    type: 'outgoing',
    status: 'Completed'
  },
  {
    id: 't5',
    entity: 'Salary from Wexler',
    date: '2025-03-24',
    time: '18:45',
    channel: 'Payroll',
    amount: 2250,
    category: 'Income',
    type: 'incoming',
    status: 'Completed'
  }
]

const INITIAL_CARDS: Card[] = [
  {
    id: 'card-1',
    label: 'Primary Card',
    type: 'Credit',
    number: '9282 0348 1980 2258',
    holder: 'Danver Young',
    balance: 3525.9,
    limit: 5000,
    expiry: '09/25',
    color: '#2E46FF'
  },
  {
    id: 'card-2',
    label: 'Everyday Debit',
    type: 'Debit',
    number: '5025 9981 4210 7645',
    holder: 'Danver Young',
    balance: 1295.24,
    limit: 2000,
    expiry: '03/27',
    color: '#F97316'
  }
]

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2
  }).format(value)

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })

function App() {
  const [activeNav, setActiveNav] = useState(NAV_LINKS[0].id)
  const [cards, setCards] = useState<Card[]>(INITIAL_CARDS)
  const [selectedCardId, setSelectedCardId] = useState<string>(
    INITIAL_CARDS[0]?.id ?? ''
  )
  const [transactions, setTransactions] =
    useState<Transaction[]>(INITIAL_TRANSACTIONS)
  const [searchTerm, setSearchTerm] = useState('')
  const [timeframe, setTimeframe] = useState<keyof typeof FINANCE_STATS>(
    'monthly'
  )
  const [transferForm, setTransferForm] = useState({
    contactId: CONTACTS[0].id,
    amount: '',
    note: ''
  })
  const [cardForm, setCardForm] = useState({
    label: '',
    number: '',
    holder: 'Danver Young',
    type: 'Credit' as Card['type'],
    expiry: '',
    color: '#1F2937'
  })
  const [toast, setToast] = useState<null | {
    message: string
    tone: 'success' | 'danger'
  }>(null)
  const [transactionFilter, setTransactionFilter] =
    useState<TransactionFilter>('all')
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>({
    twoFactor: true,
    deviceAlerts: true,
    biometric: true
  })
  const [notificationSettings, setNotificationSettings] =
    useState<NotificationSettings>({
      spendAlerts: true,
      productUpdates: true,
      marketing: false
    })
  const [preferredCurrency, setPreferredCurrency] = useState<string>(
    AVAILABLE_CURRENCIES[0]
  )
  const [themePreference, setThemePreference] = useState<'system' | 'light' | 'dark'>(
    'system'
  )

  const toggleSecuritySetting = (setting: keyof SecuritySettings) => {
    setSecuritySettings((prev) => ({ ...prev, [setting]: !prev[setting] }))
  }

  const toggleNotificationSetting = (setting: keyof NotificationSettings) => {
    setNotificationSettings((prev) => ({ ...prev, [setting]: !prev[setting] }))
  }

  const selectedCard = cards.find((card) => card.id === selectedCardId)

  const filteredTransactions = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return transactions
    return transactions.filter(
      (tx) =>
        tx.entity.toLowerCase().includes(term) ||
        tx.channel.toLowerCase().includes(term) ||
        tx.category.toLowerCase().includes(term)
    )
  }, [transactions, searchTerm])

  const totals = useMemo(() => {
    const income = transactions
      .filter((tx) => tx.type === 'incoming')
      .reduce((sum, tx) => sum + tx.amount, 0)

    const expenses = transactions
      .filter((tx) => tx.type === 'outgoing')
      .reduce((sum, tx) => sum + tx.amount, 0)

    const balance = cards.reduce((sum, card) => sum + card.balance, 0)
    const savings = SAVINGS.reduce((sum, goal) => sum + goal.amount, 0)

    return { income, expenses, balance, savings }
  }, [transactions, cards])

  const totalFlow = totals.income + totals.expenses || 1
  const activityCompletion = Math.min(
    120,
    Math.max(0, Math.round((totals.balance / totalFlow) * 100))
  )

  const activeNavItem = NAV_LINKS.find((nav) => nav.id === activeNav)
  const pageSubtitle =
    PAGE_SUBHEADINGS[activeNav] ?? 'Stay on top of every financial signal'

  const renderDashboard = () => (
    <div className="content-grid">
      <div className="primary-column">
        <section className="overview">
          {[
            {
              title: 'Balance',
              amount: totals.balance,
              delta: '+8.5%',
              color: '#C3B5FF',
              icon: FiPieChart
            },
            {
              title: 'Income',
              amount: totals.income,
              delta: '+2.1%',
              color: '#ACD8FF',
              icon: FiTrendingUp
            },
            {
              title: 'Expenses',
              amount: totals.expenses,
              delta: '-3.2%',
              color: '#FEC3A6',
              icon: FiBook
            },
            {
              title: 'Savings',
              amount: totals.savings,
              delta: '+1.6%',
              color: '#FFE7A1',
              icon: FiBriefcase
            }
          ].map((card) => (
            <article className="stat-card" key={card.title}>
              <div className="stat-icon" style={{ background: card.color }}>
                <card.icon />
              </div>
              <p>{card.title}</p>
              <h3>{formatCurrency(card.amount)}</h3>
              <small>{card.delta} vs last period</small>
            </article>
          ))}
        </section>

        <section className="panel finance">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Finance Statistic</p>
              <h2>{timeframe === 'monthly' ? 'Monthly' : 'Weekly'} Flow</h2>
            </div>
            <div className="finance-tabs">
              {(['monthly', 'weekly'] as Array<keyof typeof FINANCE_STATS>).map(
                (frame) => (
                  <button
                    key={frame}
                    className={frame === timeframe ? 'active' : ''}
                    onClick={() => setTimeframe(frame)}
                  >
                    {frame.charAt(0).toUpperCase() + frame.slice(1)}
                  </button>
                )
              )}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={FINANCE_STATS[timeframe]}>
              <defs>
                <linearGradient id="cashflow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#4F46E5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="label" axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: 'none' }}
                formatter={(value: number) => formatCurrency(value)}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#4F46E5"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#cashflow)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </section>

        <section className="split-panels">
          <article className="panel activity">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Activity</p>
                <h2>Spending Focus</h2>
              </div>
              <button className="ghost">
                View all
                <FiChevronRight />
              </button>
            </div>
            <div className="activity-body">
              <ResponsiveContainer width="50%" height={260}>
                <RadialBarChart
                  innerRadius="30%"
                  outerRadius="80%"
                  data={ACTIVITY}
                  startAngle={90}
                  endAngle={-270}
                >
                  <RadialBar background dataKey="value" cornerRadius={8} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="activity-meta">
                <h3>{activityCompletion}%</h3>
                <p>Financial health score</p>
                <ul>
                  {ACTIVITY.map((item) => (
                    <li key={item.name}>
                      <span style={{ background: item.fill }} />
                      <div>
                        <p>{item.name}</p>
                        <small>{item.value}%</small>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          <article className="panel transactions">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Transactions</p>
                <h2>Recent Activity</h2>
              </div>
              <button className="ghost">
                Export
                <FiSend />
              </button>
            </div>
            <div className="transaction-list">
              <div className="transaction-headings">
                <span>Name</span>
                <span>Date</span>
                <span>Time</span>
                <span>Amount</span>
              </div>
              {filteredTransactions.map((tx) => (
                <div className="transaction-row" key={tx.id}>
                  <div className="entity">
                    <div className="avatar">
                      {tx.entity
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                    </div>
                    <div>
                      <p>{tx.entity}</p>
                      <small>{tx.channel}</small>
                    </div>
                  </div>
                  <span>{formatDate(tx.date)}</span>
                  <span>{tx.time}</span>
                  <span
                    className={tx.type === 'incoming' ? 'positive' : 'negative'}
                  >
                    {tx.type === 'incoming' ? '+' : '-'}
                    {formatCurrency(tx.amount)}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>

      <aside className="secondary-column">
        <section className="panel cards">
          <div className="panel-header">
            <div>
              <p className="eyebrow">My Cards</p>
              <h2>Wallet</h2>
            </div>
            <button className="ghost">
              Manage
              <FiMoreHorizontal />
            </button>
          </div>
          <div className="card-carousel">
            {cards.map((card) => (
              <button
                key={card.id}
                className={`credit-card ${
                  selectedCardId === card.id ? 'selected' : ''
                }`}
                style={{ background: card.color }}
                onClick={() => setSelectedCardId(card.id)}
              >
                <p className="card-type">{card.type} Card</p>
                <h3>{card.balance ? formatCurrency(card.balance) : '$0.00'}</h3>
                <p className="card-number">{card.number}</p>
                <div className="card-meta">
                  <div>
                    <small>Holder</small>
                    <p>{card.holder}</p>
                  </div>
                  <div>
                    <small>Expires</small>
                    <p>{card.expiry}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <form className="add-card" onSubmit={handleAddCard}>
            <div className="panel-header slim">
              <div>
                <p className="eyebrow">Add new card</p>
                <h3>Secure & instant</h3>
              </div>
              <button type="submit" className="icon-button primary">
                <FiPlus />
              </button>
            </div>
            <label>
              Card label
              <input
                value={cardForm.label}
                onChange={(event) =>
                  setCardForm((prev) => ({ ...prev, label: event.target.value }))
                }
                placeholder="Personal Visa"
              />
            </label>
            <label>
              Card number
              <input
                value={cardForm.number}
                onChange={(event) =>
                  setCardForm((prev) => ({
                    ...prev,
                    number: event.target.value
                  }))
                }
                placeholder="1234 5678 9012 3456"
              />
            </label>
            <div className="form-row">
              <label>
                Expiry
                <input
                  value={cardForm.expiry}
                  onChange={(event) =>
                    setCardForm((prev) => ({
                      ...prev,
                      expiry: event.target.value
                    }))
                  }
                  placeholder="MM/YY"
                />
              </label>
              <label>
                Type
                <select
                  value={cardForm.type}
                  onChange={(event) =>
                    setCardForm((prev) => ({
                      ...prev,
                      type: event.target.value as Card['type']
                    }))
                  }
                >
                  <option value="Credit">Credit</option>
                  <option value="Debit">Debit</option>
                </select>
              </label>
            </div>
          </form>
        </section>

        <section className="panel transfer">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Send Money</p>
              <h2>Quick Transfer</h2>
            </div>
          </div>
          <div className="contacts">
            {CONTACTS.map((contact) => (
              <button
                key={contact.id}
                className={`contact ${
                  transferForm.contactId === contact.id ? 'selected' : ''
                }`}
                onClick={() =>
                  setTransferForm((prev) => ({ ...prev, contactId: contact.id }))
                }
              >
                <span>{contact.avatar}</span>
                <p>{contact.name}</p>
              </button>
            ))}
          </div>
          <form onSubmit={handleSendMoney} className="transfer-form">
            <label>
              Amount
              <input
                type="number"
                value={transferForm.amount}
                onChange={(event) =>
                  setTransferForm((prev) => ({
                    ...prev,
                    amount: event.target.value
                  }))
                }
                placeholder="0.00"
              />
            </label>
            <label>
              Note
              <input
                value={transferForm.note}
                onChange={(event) =>
                  setTransferForm((prev) => ({
                    ...prev,
                    note: event.target.value
                  }))
                }
                placeholder="What is this for?"
              />
            </label>
            <button type="submit" className="primary-button">
              <FiSend />
              Send Money
            </button>
          </form>
        </section>

        <section className="panel savings">
          <div className="panel-header">
            <div>
              <p className="eyebrow">My Saving</p>
              <h2>Goals</h2>
            </div>
          </div>
          <ul>
            {SAVINGS.map((goal) => {
              const progress = Math.min(
                100,
                Math.round((goal.amount / goal.goal) * 100)
              )

  return (
                <li key={goal.id}>
      <div>
                    <p>{goal.name}</p>
                    <small>
                      {formatCurrency(goal.amount)} of {formatCurrency(goal.goal)}
                    </small>
      </div>
                  <div className="progress">
                    <span style={{ width: `${progress}%`, background: goal.color }} />
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      </aside>
    </div>
  )

  const renderAnalytics = () => (
    <div className="page-grid analytics-grid">
      <section className="panel kpi-grid">
        {ANALYTICS_KPIS.map((kpi) => (
          <article key={kpi.id} className="analytics-card">
            <p>{kpi.label}</p>
            <h3>{kpi.value}</h3>
            <small>{kpi.change} vs last cycle</small>
          </article>
        ))}
      </section>

      <section className="panel span-2">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Spending Velocity</p>
            <h2>Flow vs Forecast</h2>
          </div>
          <div className="finance-tabs compact">
            {(['monthly', 'weekly'] as Array<keyof typeof FINANCE_STATS>).map(
              (frame) => (
                <button
                  key={frame}
                  className={frame === timeframe ? 'active' : ''}
                  onClick={() => setTimeframe(frame)}
                >
                  {frame.charAt(0).toUpperCase() + frame.slice(1)}
        </button>
              )
            )}
      </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={FINANCE_STATS[timeframe]}>
            <defs>
              <linearGradient id="analyticsFlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="label" axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ borderRadius: 12, border: 'none' }}
              formatter={(value: number) => formatCurrency(value)}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#0EA5E9"
              strokeWidth={3}
              fill="url(#analyticsFlow)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Categories</p>
            <h2>Live Breakdown</h2>
          </div>
        </div>
        <ul className="list-card">
          {CATEGORY_BREAKDOWN.map((category) => (
            <li key={category.id}>
              <div>
                <p>{category.label}</p>
                <small>{formatCurrency(category.amount)}</small>
              </div>
              <div className="progress">
                <span style={{ width: `${category.percent}%` }} />
              </div>
              <span className="chip neutral">{category.delta}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Channel Mix</p>
            <h2>Engagement Split</h2>
          </div>
        </div>
        <ul className="list-card split">
          {CHANNEL_PERFORMANCE.map((channel) => (
            <li key={channel.id}>
              <p>{channel.label}</p>
              <div className="progress">
                <span style={{ width: `${channel.percent}%` }} />
              </div>
              <strong>{channel.percent}%</strong>
            </li>
          ))}
        </ul>
        <div className="insight-box">
          <p className="eyebrow">Insights</p>
          <ul>
            {ANALYTICS_INSIGHTS.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )

  const renderWallet = () => (
    <div className="wallet-grid">
      <section className="panel wallet-main">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Cards</p>
            <h2>All Wallets</h2>
          </div>
          <span className="chip neutral">
            {cards.length} {cards.length === 1 ? 'card' : 'cards'}
          </span>
        </div>
        <div className="card-carousel horizontal">
          {cards.map((card) => (
            <button
              key={card.id}
              className={`credit-card ${
                selectedCardId === card.id ? 'selected' : ''
              }`}
              style={{ background: card.color }}
              onClick={() => setSelectedCardId(card.id)}
            >
              <p className="card-type">{card.type} Card</p>
              <h3>{formatCurrency(card.balance)}</h3>
              <p className="card-number">{card.number}</p>
              <div className="card-meta">
                <div>
                  <small>Holder</small>
                  <p>{card.holder}</p>
                </div>
                <div>
                  <small>Expires</small>
                  <p>{card.expiry}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
        <form className="add-card inline" onSubmit={handleAddCard}>
          <div className="panel-header slim">
            <div>
              <p className="eyebrow">Add new card</p>
              <h3>Instant issuance</h3>
            </div>
            <button type="submit" className="icon-button primary">
              <FiPlus />
            </button>
          </div>
          <div className="form-row">
            <label>
              Label
              <input
                value={cardForm.label}
                onChange={(event) =>
                  setCardForm((prev) => ({ ...prev, label: event.target.value }))
                }
                placeholder="Personal Visa"
              />
            </label>
            <label>
              Number
              <input
                value={cardForm.number}
                onChange={(event) =>
                  setCardForm((prev) => ({ ...prev, number: event.target.value }))
                }
                placeholder="1234 5678 9012 3456"
              />
            </label>
            <label>
              Expiry
              <input
                value={cardForm.expiry}
                onChange={(event) =>
                  setCardForm((prev) => ({ ...prev, expiry: event.target.value }))
                }
                placeholder="MM/YY"
              />
            </label>
            <label>
              Type
              <select
                value={cardForm.type}
                onChange={(event) =>
                  setCardForm((prev) => ({
                    ...prev,
                    type: event.target.value as Card['type']
                  }))
                }
              >
                <option value="Credit">Credit</option>
                <option value="Debit">Debit</option>
              </select>
            </label>
          </div>
        </form>
      </section>

      <section className="panel wallet-bills">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Upcoming</p>
            <h2>Scheduled Bills</h2>
          </div>
          <button className="ghost">
            Create
            <FiPlus />
          </button>
        </div>
        <ul className="list-card">
          {UPCOMING_BILLS.map((bill) => (
            <li key={bill.id}>
              <div>
                <p>{bill.label}</p>
                <small>
                  <FiCalendar /> {bill.due}
                </small>
              </div>
              <span className="chip neutral">{bill.status}</span>
              <strong>{formatCurrency(bill.amount)}</strong>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel wallet-summary">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Card Detail</p>
            <h2>Spending Controls</h2>
          </div>
        </div>
        <div className="summary-grid">
          <div>
            <p>Current balance</p>
            <h3>{formatCurrency(selectedCard?.balance ?? 0)}</h3>
          </div>
          <div>
            <p>Monthly limit</p>
            <h3>{formatCurrency(selectedCard?.limit ?? 0)}</h3>
          </div>
          <div>
            <p>Available</p>
            <h3>
              {formatCurrency(
                (selectedCard?.limit ?? 0) - (selectedCard?.balance ?? 0)
              )}
            </h3>
          </div>
        </div>
        <ul className="toggle-list">
          {['Online payments', 'ATM withdrawals', 'International'].map((label) => (
            <li key={label}>
              <span>{label}</span>
              <button type="button" className="toggle on">
                <span />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )

  const renderTransactionsPage = () => {
    const transactionsByType = filteredTransactions.filter(
      (tx) => transactionFilter === 'all' || tx.type === transactionFilter
    )

    const totalsByType = transactions.reduce(
      (acc, tx) => {
        acc[tx.type] += tx.amount
        return acc
      },
      { incoming: 0, outgoing: 0 }
    )

    return (
      <div className="transactions-grid">
        <section className="panel transaction-toolbar">
          <div className="chip-group">
            {(['all', 'incoming', 'outgoing'] as TransactionFilter[]).map((filter) => (
              <button
                key={filter}
                className={`chip ${transactionFilter === filter ? 'active' : ''}`}
                onClick={() => setTransactionFilter(filter)}
              >
                {filter === 'all'
                  ? 'All'
                  : filter === 'incoming'
                    ? 'Incoming'
                    : 'Outgoing'}
              </button>
            ))}
          </div>
          <button className="ghost">
            <FiDownload />
            Export CSV
          </button>
        </section>

        <section className="panel transactions-table">
          <div className="transaction-headings extended">
            <span>Name</span>
            <span>Channel</span>
            <span>Date</span>
            <span>Status</span>
            <span>Amount</span>
          </div>
          {transactionsByType.map((tx) => (
            <div className="transaction-row extended" key={tx.id}>
              <div className="entity">
                <div className="avatar">
                  {tx.entity
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div>
                  <p>{tx.entity}</p>
                  <small>{tx.category}</small>
                </div>
              </div>
              <span>{tx.channel}</span>
              <span>{formatDate(tx.date)}</span>
              <span className="chip neutral">{tx.status}</span>
              <span className={tx.type === 'incoming' ? 'positive' : 'negative'}>
                {tx.type === 'incoming' ? '+' : '-'}
                {formatCurrency(tx.amount)}
              </span>
            </div>
          ))}
        </section>

        <section className="panel transaction-summary">
          <div>
            <p>Total inflow</p>
            <h3>{formatCurrency(totalsByType.incoming)}</h3>
          </div>
          <div>
            <p>Total outflow</p>
            <h3>{formatCurrency(totalsByType.outgoing)}</h3>
          </div>
          <div>
            <p>Net</p>
            <h3>{formatCurrency(totalsByType.incoming - totalsByType.outgoing)}</h3>
          </div>
        </section>
      </div>
    )
  }

  const renderInvest = () => (
    <div className="invest-grid">
      <section className="panel invest-hero">
        <div className="summary-grid">
          <div>
            <p>Portfolio value</p>
            <h2>{formatCurrency(INVEST_SUMMARY.totalValue)}</h2>
            <small>{INVEST_SUMMARY.change} this month</small>
          </div>
          <div>
            <p>Risk level</p>
            <h3>{INVEST_SUMMARY.risk}</h3>
            <small>Target allocation maintained</small>
          </div>
          <div>
            <p>Yield</p>
            <h3>{INVEST_SUMMARY.yield}</h3>
            <small>Rolling 12 months</small>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={INVEST_TRENDS}>
            <defs>
              <linearGradient id="investTrend" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22C55E" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="label" axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ borderRadius: 12, border: 'none' }}
              formatter={(value: number) => formatCurrency(value)}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#15803D"
              strokeWidth={3}
              fill="url(#investTrend)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </section>

      <section className="panel holdings">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Positions</p>
            <h2>Allocation Detail</h2>
          </div>
          <button className="ghost">
            Rebalance
            <FiTrendingUp />
          </button>
        </div>
        <div className="holdings-table">
          <div className="transaction-headings extended">
            <span>Asset</span>
            <span>Type</span>
            <span>Allocation</span>
            <span>Value</span>
            <span>Change</span>
          </div>
          {INVEST_POSITIONS.map((position) => (
            <div className="transaction-row extended" key={position.id}>
              <span>{position.asset}</span>
              <span>{position.type}</span>
              <span>{position.allocation}%</span>
              <span>{formatCurrency(position.value)}</span>
              <span className={position.change.includes('-') ? 'negative' : 'positive'}>
                {position.change}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )

  const renderAccount = () => (
    <div className="account-grid">
      <section className="panel profile-card">
        <div className="profile-header">
          <div className="profile-avatar">DY</div>
          <div>
            <h2>Danver Young</h2>
            <small>{ACCOUNT_PROFILE.tier} Customer</small>
          </div>
        </div>
        <ul className="info-list">
          <li>
            <FiUser />
            <div>
              <p>Customer ID</p>
              <strong>{ACCOUNT_PROFILE.customerId}</strong>
            </div>
          </li>
          <li>
            <FiMail />
            <div>
              <p>Email</p>
              <strong>{ACCOUNT_PROFILE.email}</strong>
            </div>
          </li>
          <li>
            <FiPhone />
            <div>
              <p>Phone</p>
              <strong>{ACCOUNT_PROFILE.phone}</strong>
            </div>
          </li>
          <li>
            <FiMapPin />
            <div>
              <p>Address</p>
              <strong>{ACCOUNT_PROFILE.address}</strong>
            </div>
          </li>
        </ul>
        <div className="badge success">{ACCOUNT_PROFILE.kycLevel}</div>
      </section>

      <section className="panel security-panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Security</p>
            <h2>Protection Layers</h2>
          </div>
        </div>
        <ul className="toggle-list">
          <li>
            <div>
              <p>Two-factor authentication</p>
              <small>Code via SMS & authenticator app</small>
            </div>
            <button
              type="button"
              className={`toggle ${securitySettings.twoFactor ? 'on' : ''}`}
              onClick={() => toggleSecuritySetting('twoFactor')}
            >
              <span />
            </button>
          </li>
          <li>
            <div>
              <p>Trusted device alerts</p>
              <small>Notifies on new sign-ins</small>
            </div>
            <button
              type="button"
              className={`toggle ${securitySettings.deviceAlerts ? 'on' : ''}`}
              onClick={() => toggleSecuritySetting('deviceAlerts')}
            >
              <span />
            </button>
          </li>
          <li>
            <div>
              <p>Biometric unlock</p>
              <small>Face ID / Touch ID enabled</small>
            </div>
            <button
              type="button"
              className={`toggle ${securitySettings.biometric ? 'on' : ''}`}
              onClick={() => toggleSecuritySetting('biometric')}
            >
              <span />
            </button>
          </li>
        </ul>
      </section>
    </div>
  )

  const renderSettings = () => (
    <div className="settings-grid">
      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Preferences</p>
            <h2>Localization</h2>
          </div>
        </div>
        <label>
          Primary currency
          <select
            value={preferredCurrency}
            onChange={(event) => setPreferredCurrency(event.target.value)}
          >
            {AVAILABLE_CURRENCIES.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
        </label>
        <div className="theme-selector">
          {(['system', 'light', 'dark'] as Array<'system' | 'light' | 'dark'>).map(
            (theme) => (
              <button
                key={theme}
                className={`chip ${themePreference === theme ? 'active' : ''}`}
                onClick={() => setThemePreference(theme)}
              >
                {theme.charAt(0).toUpperCase() + theme.slice(1)}
              </button>
            )
          )}
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Notifications</p>
            <h2>Delivery Rules</h2>
          </div>
        </div>
        <ul className="toggle-list">
          <li>
            <div>
              <p>Spend alerts</p>
              <small>Triggered on large or unusual spend</small>
            </div>
            <button
              type="button"
              className={`toggle ${notificationSettings.spendAlerts ? 'on' : ''}`}
              onClick={() => toggleNotificationSetting('spendAlerts')}
            >
              <span />
            </button>
          </li>
          <li>
            <div>
              <p>Product updates</p>
              <small>New features and beta releases</small>
            </div>
            <button
              type="button"
              className={`toggle ${notificationSettings.productUpdates ? 'on' : ''}`}
              onClick={() => toggleNotificationSetting('productUpdates')}
            >
              <span />
            </button>
          </li>
          <li>
            <div>
              <p>Marketing emails</p>
              <small>Campaigns and partner offers</small>
            </div>
            <button
              type="button"
              className={`toggle ${notificationSettings.marketing ? 'on' : ''}`}
              onClick={() => toggleNotificationSetting('marketing')}
            >
              <span />
            </button>
          </li>
        </ul>
      </section>

      <section className="panel danger-zone">
        <div>
          <p className="eyebrow">Danger Zone</p>
          <h2>Close or pause account</h2>
          <p>Export your data or temporarily freeze your cards anytime.</p>
        </div>
        <button className="primary-button destructive">Freeze assets</button>
      </section>
    </div>
  )

  const renderActivePage = () => {
    switch (activeNav) {
      case 'analytics':
        return renderAnalytics()
      case 'wallet':
        return renderWallet()
      case 'transactions':
        return renderTransactionsPage()
      case 'invest':
        return renderInvest()
      case 'account':
        return renderAccount()
      case 'settings':
        return renderSettings()
      default:
        return renderDashboard()
    }
  }

  const handleAddCard = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (cardForm.number.length < 8 || !cardForm.expiry) {
      setToast({
        message: 'Please provide a valid card number and expiry date.',
        tone: 'danger'
      })
      return
    }

    const newCard: Card = {
      id: `card-${Date.now()}`,
      label: cardForm.label || 'New Card',
      number: cardForm.number.replace(/(.{4})/g, '$1 ').trim(),
      holder: cardForm.holder,
      balance: 0,
      limit: cardForm.type === 'Credit' ? 4000 : 2000,
      expiry: cardForm.expiry,
      type: cardForm.type,
      color: cardForm.color
    }

    setCards((prev) => [...prev, newCard])
    setSelectedCardId(newCard.id)
    setCardForm({
      label: '',
      number: '',
      holder: 'Danver Young',
      type: 'Credit',
      expiry: '',
      color: '#1F2937'
    })

    setToast({ message: 'New card added to your wallet.', tone: 'success' })
  }

  const handleSendMoney = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!selectedCard) return

    const amount = Number(transferForm.amount)
    if (!amount || amount <= 0) {
      setToast({ message: 'Enter an amount greater than zero.', tone: 'danger' })
      return
    }

    if (amount > selectedCard.balance) {
      setToast({
        message: 'Insufficient balance on selected card.',
        tone: 'danger'
      })
      return
    }

    const contact = CONTACTS.find((c) => c.id === transferForm.contactId)
    if (!contact) return

    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        entity: contact.name,
        channel: 'Transfer',
        category: 'Friends',
        amount,
        date: new Date().toISOString(),
        time: new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit'
        }),
        status: 'Completed',
        type: 'outgoing'
      },
      ...prev
    ])

    setCards((prev) =>
      prev.map((card) =>
        card.id === selectedCard.id
          ? { ...card, balance: Number((card.balance - amount).toFixed(2)) }
          : card
      )
    )

    setTransferForm((prev) => ({
      ...prev,
      amount: '',
      note: ''
    }))

    setToast({
      message: `Transfer to ${contact.name} scheduled successfully.`,
      tone: 'success'
    })
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="logo-dot" />
          <div>
            <p className="brand-title">Funder</p>
            <p className="brand-subtitle">Digital Banking</p>
          </div>
        </div>
        <nav className="nav-links">
          {NAV_LINKS.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              className={`nav-link ${activeNav === id ? 'active' : ''}`}
              onClick={() => setActiveNav(id)}
            >
              <Icon />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="support-card">
          <p>Need help?</p>
          <p>We&apos;re online 24/7</p>
          <button>Chat with us</button>
        </div>
      </aside>

      <section className="content">
        <header className="toolbar">
          <div>
            <p className="eyebrow">{pageSubtitle}</p>
            <h1>{activeNavItem?.label ?? 'Dashboard'}</h1>
          </div>
          <div className="toolbar-right">
            <div className="search">
              <FiSearch />
              <input
                placeholder="Search anything..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>
            <button className="icon-button">
              <FiBell />
            </button>
            <div className="user-badge">
              <span>DY</span>
              <div>
                <p>Danver Young</p>
                <small>Customer</small>
              </div>
            </div>
          </div>
        </header>

        <div className="page-content">{renderActivePage()}</div>
      </section>

      {toast && (
        <div className={`toast ${toast.tone}`} role="status">
          {toast.message}
          <button onClick={() => setToast(null)}>Dismiss</button>
        </div>
      )}
    </div>
  )
}

export default App
