import { lazy, Suspense, useState } from 'react'
import Nav from './components/Nav.jsx'
import Home from './views/Home.jsx'
import CultureView from './views/CultureView.jsx'

const TimelineView = lazy(() => import('./views/TimelineView.jsx'))
const InsightView = lazy(() => import('./views/InsightView.jsx'))
const TravelView = lazy(() => import('./views/TravelView.jsx'))
const EmperorsView = lazy(() => import('./views/EmperorsView.jsx'))

export default function App() {
  const [view, setView] = useState('home')
  const [themeClass, setThemeClass] = useState('theme-home')
  const [dynId, setDynId] = useState(null)

  const go = (v) => {
    setView(v)
    if (v !== 'timeline') setThemeClass('theme-home')
    window.scrollTo({
      top: 0,
      behavior: 'scrollBehavior' in document.documentElement.style ? 'instant' : 'auto'
    })
  }

  // 首页朝代卡 → 直达时空长卷对应朝代
  const openDynasty = (id) => {
    setDynId(id)
    setView('timeline')
    setThemeClass(`theme-${id}`)
    window.scrollTo({
      top: 0,
      behavior: 'scrollBehavior' in document.documentElement.style ? 'instant' : 'auto'
    })
  }

  return (
    <div className={`app ${themeClass}`}>
      <Nav view={view} onChange={go} />
      <main className="page">
        <Suspense fallback={<div className="page-loading">⏳ 加载中…</div>}>
          {view === 'home' && <Home go={go} onOpenDynasty={openDynasty} />}
          {view === 'timeline' && (
            <TimelineView key={dynId || 'qin'} initialDynasty={dynId || 'qin'} onTheme={setThemeClass} />
          )}
          {view === 'emperors' && <EmperorsView />}
          {view === 'insight' && <InsightView />}
          {view === 'travel' && <TravelView />}
          {view === 'culture' && <CultureView />}
        </Suspense>
      </main>
      <footer className="site-footer">
        华夏两千年 · 历史科普站（第一期） · 疆域与数据均为约略示意，史实以课本主流说法为准 · 供学习交流
      </footer>
    </div>
  )
}
