const NAV_ITEMS = [
  { key: 'home', label: '首页', sub: '门户' },
  { key: 'timeline', label: '时空长卷', sub: '时间轴·疆域' },
  { key: 'emperors', label: '历代皇帝', sub: '帝系统谱' },
  { key: 'insight', label: '数据洞察', sub: '历代对比' },
  { key: 'travel', label: '穿越指南', sub: '趣味科普' },
  { key: 'culture', label: '文化图鉴', sub: '文物·官服·都城' }
]

export default function Nav({ view, onChange }) {
  return (
    <nav className="site-nav">
      <div className="site-nav__inner">
        <button
          className="site-nav__brand nav-link"
          onClick={() => onChange('home')}
          style={{ padding: 0 }}
          title="返回首页"
        >
          华夏两千年
          <small>公元前221 — 公元1949</small>
        </button>
        <div className="site-nav__links">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              className={`nav-link ${view === item.key ? 'active' : ''}`}
              onClick={() => onChange(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
