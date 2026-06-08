import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Activity,
  Bell,
  CheckCircle2,
  CirclePause,
  Clock3,
  DatabaseZap,
  GitBranch,
  MessageSquare,
  Play,
  Plus,
  RefreshCw,
  Settings2,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import './style.css'

const steps = [
  { title: 'New lead from website', detail: 'Webhook receives form data', icon: Sparkles, status: 'live' },
  { title: 'Enrich company', detail: 'Find size, industry, region', icon: DatabaseZap, status: 'live' },
  { title: 'Send Slack alert', detail: 'Route to sales channel', icon: MessageSquare, status: 'live' },
  { title: 'Create CRM task', detail: 'Assign follow-up owner', icon: CheckCircle2, status: 'live' },
  { title: 'Weekly summary', detail: 'Email performance digest', icon: Bell, status: 'paused' },
]

const baseLogs = [
  { time: '09:42', title: 'Webhook received', detail: 'Lead: BrightCo, 85 employees', status: 'success' },
  { time: '09:42', title: 'Company enriched', detail: 'Matched SaaS, Malaysia, Series A', status: 'success' },
  { time: '09:43', title: 'Slack alert sent', detail: '#sales-intake notified', status: 'success' },
  { time: '09:43', title: 'CRM task created', detail: 'Owner: Zia, due tomorrow', status: 'success' },
]

function App() {
  const [isPaused, setIsPaused] = useState(false)
  const [runs, setRuns] = useState(1284)
  const [logs, setLogs] = useState(baseLogs)
  const [selectedStep, setSelectedStep] = useState(1)

  function runTest() {
    setRuns((current) => current + 1)
    setLogs((current) => [
      { time: 'Now', title: 'Test run completed', detail: '5 steps checked in 1.8s', status: 'success' },
      ...current.slice(0, 5),
    ])
    setIsPaused(false)
  }

  return (
    <main className="shell">
      <aside className="nav">
        <div className="brand"><GitBranch size={20} /><span>OpsPilot</span></div>
        {['Workflows', 'Runs', 'Integrations', 'Rules', 'Settings'].map((item, index) => (
          <button key={item} className={index === 0 ? 'active' : ''}>{item}</button>
        ))}
      </aside>

      <section className="main">
        <header className="commandbar">
          <div>
            <h1>Lead intake automation</h1>
            <p>Turns new website leads into enriched CRM tasks with alerts and weekly reporting.</p>
          </div>
          <div className="actions">
            <button onClick={() => setIsPaused((value) => !value)}>
              <CirclePause size={16} /> {isPaused ? 'Resume' : 'Pause'} workflow
            </button>
            <button className="primary" onClick={runTest}><Play size={16} /> Run test</button>
          </div>
        </header>

        <section className="metrics">
          <Metric label="Runs this month" value={runs.toLocaleString()} change="+18%" />
          <Metric label="Avg duration" value="1.8s" change="-22%" />
          <Metric label="Success rate" value={isPaused ? 'Paused' : '99.2%'} change="Healthy" />
          <Metric label="Manual hours saved" value="73h" change="Q2 estimate" />
        </section>

        <section className="canvas">
          <div className="canvas-toolbar">
            <strong>Workflow canvas</strong>
            <div>
              <button><Plus size={15} /> Add step</button>
              <button><SlidersHorizontal size={15} /> Filters</button>
            </div>
          </div>

          <div className="flow">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <React.Fragment key={step.title}>
                  <button
                    className={`node ${selectedStep === index ? 'selected' : ''} ${step.status}`}
                    onClick={() => setSelectedStep(index)}
                  >
                    <Icon size={20} />
                    <span>
                      <strong>{step.title}</strong>
                      <small>{step.detail}</small>
                    </span>
                    <em>{step.status}</em>
                  </button>
                  {index < steps.length - 1 && <div className="connector" />}
                </React.Fragment>
              )
            })}
          </div>
        </section>
      </section>

      <aside className="panel">
        <div className="panel-head">
          <div>
            <span>Execution details</span>
            <h2>{steps[selectedStep].title}</h2>
          </div>
          <button><Settings2 size={16} /></button>
        </div>

        <div className="health">
          <Activity size={18} />
          <div>
            <strong>{isPaused ? 'Paused by operator' : 'Running normally'}</strong>
            <p>Last successful run completed less than a minute ago.</p>
          </div>
        </div>

        <div className="log-title"><Clock3 size={16} /> Run log</div>
        <div className="logs">
          {logs.map((log) => (
            <article className="log" key={`${log.time}-${log.title}`}>
              <span>{log.time}</span>
              <div>
                <strong>{log.title}</strong>
                <p>{log.detail}</p>
              </div>
              <CheckCircle2 size={16} />
            </article>
          ))}
        </div>

        <button className="refresh" onClick={runTest}><RefreshCw size={16} /> Re-run last sample</button>
      </aside>
    </main>
  )
}

function Metric({ label, value, change }) {
  return (
    <article className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
      <em>{change}</em>
    </article>
  )
}

createRoot(document.getElementById('app')).render(<App />)
