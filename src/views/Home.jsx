import dynasties, { fmtYear } from '../data/dynasties'
import { events } from '../data/events'
import { persons } from '../data/persons'
import { getCulture } from '../data/culture'

const MODULES = [
  {
    key: 'timeline',
    icon: '🗺',
    title: '时空长卷',
    desc: '拖动时间滑块，看两千年疆域涨缩、事件沉浮。',
    more: '进入长卷 →'
  },
  {
    key: 'emperors',
    icon: '👑',
    title: '历代皇帝',
    desc: '从秦始皇到宣统退位，按时间排列在位年份与重大事件。',
    more: '查阅帝系 →'
  },
  {
    key: 'insight',
    icon: '📊',
    title: '数据洞察',
    desc: '人口、版图、皇帝任期、治乱循环，一眼看尽历代兴衰。',
    more: '看数据 →'
  },
  {
    key: 'travel',
    icon: '🧭',
    title: '穿越指南',
    desc: '穿越前必读：衣食住行、避讳禁忌、人物问答、历史岔路口。',
    more: '准备穿越 →'
  },
  {
    key: 'culture',
    icon: '🏺',
    title: '文化图鉴',
    desc: '文物配图、官服、帝后大事、科技与都城，八朝文明名片。',
    more: '翻阅图鉴 →'
  }
]

function pickToday() {
  const day = Math.floor(Date.now() / 86400000)
  return {
    ev: events[day % events.length],
    person: persons[day % persons.length]
  }
}

export default function Home({ go, onOpenDynasty }) {
  const { ev, person } = pickToday()
  const evDynasty = dynasties.find((d) => d.id === ev.dynasty)

  return (
    <>
      <header className="hero hero--home">
        <div className="hero__atmosphere" aria-hidden="true" />
        <div className="hero__content">
          <p className="hero__kicker">HISTORY · 历史科普站</p>
          <h1 className="hero__title">
            <span className="hero__brand">华夏两千年</span>
          </h1>
          <p className="hero__sub">
            从秦统一到开国大典——一条时间轴，读懂八次王朝更替。不必背书，逛着逛着就懂了。
          </p>
          <div className="hero__cta">
            <button className="btn btn--primary btn--lg" onClick={() => go('timeline')}>
              开始时空之旅
            </button>
            <button className="btn btn--lg" onClick={() => go('culture')}>
              翻阅文化图鉴
            </button>
          </div>
          <div className="hero__meta">
            <span><b>{dynasties.length}</b> 主要朝代</span>
            <span><b>{events.length}+</b> 关键事件</span>
            <span><b>2170</b> 年跨度</span>
            <span><b>{persons.length}</b> 位历史人物</span>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">四大模块</h2>
          <p className="section__sub">一个历史站，四种进入方式</p>
        </div>
        <div className="module-grid">
          {MODULES.map((m, i) => (
            <button
              key={m.key}
              className="module-card"
              style={{ animationDelay: `${i * 60}ms` }}
              onClick={() => go(m.key)}
            >
              <span className="module-card__icon">{m.icon}</span>
              <div className="module-card__title">{m.title}</div>
              <div className="module-card__desc">{m.desc}</div>
              <div className="module-card__more">{m.more}</div>
            </button>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">朝代总览</h2>
          <p className="section__sub">点击进入时空长卷；封面图来自文化图鉴</p>
        </div>
        <div className="dynasty-grid dynasty-grid--visual">
          {dynasties.map((d) => {
            const cover = getCulture(d.id)?.cover
            return (
              <button
                key={d.id}
                className="dynasty-card dynasty-card--visual"
                style={{ '--color': d.color }}
                onClick={() => onOpenDynasty(d.id)}
              >
                <div className="dynasty-card__media">
                  {cover ? (
                    <img
                      src={cover}
                      alt=""
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                  ) : null}
                  <div className="dynasty-card__shade" />
                </div>
                <div className="dynasty-card__body">
                  <div className="dynasty-card__name">{d.name}</div>
                  <div className="dynasty-card__years">
                    {fmtYear(d.start)} — {fmtYear(d.end)}
                  </div>
                  <div className="dynasty-card__capital">都城：{d.capital}</div>
                  <div className="dynasty-card__go">进入长卷 →</div>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">今日推荐</h2>
          <p className="section__sub">每天换一条，两千年天天都有新故事</p>
        </div>
        <div className="today-grid">
          <div className="today-card">
            <div className="today-card__tag">今日事件</div>
            <div>
              <div className="today-card__title">
                {fmtYear(ev.year)} · {ev.title}
              </div>
              <div className="today-card__desc">
                {ev.cause} —— {ev.effect}
              </div>
              <div style={{ marginTop: 8 }}>
                <span className="tag">{evDynasty?.fullName}</span>{' '}
                <span className="tag">{ev.place}</span>
              </div>
            </div>
          </div>
          <div className="today-card">
            <div className="today-card__tag">今日人物</div>
            <div>
              <div className="today-card__title">
                {person.name} · {person.dynasty}
              </div>
              <div className="today-card__desc">{person.intro || `穿越提示：「${person.rule}」`}</div>
              <div style={{ marginTop: 8 }}>
                {person.tags.slice(0, 3).map((t) => (
                  <span key={t} className="tag" style={{ marginRight: 6 }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
