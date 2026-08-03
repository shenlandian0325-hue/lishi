import { useState, useEffect } from 'react'
import dynasties, { dynastyByYear, fmtYear } from '../data/dynasties'
import { events } from '../data/events'
import MapPanel from '../components/MapPanel.jsx'

const YEAR_MIN = -221
const YEAR_MAX = 1949

/**
 * 模块一：时空长卷
 * 左侧朝代导航 + 年份滑块 + 疆域地图联动 + 朝代大事记
 */
export default function TimelineView({ initialDynasty = 'qin', onTheme }) {
  const [dynId, setDynId] = useState(initialDynasty)
  // 初始年份与选中朝代起点对齐，避免"朝代已切换、横幅仍停在公元前221年"的错位
  const [year, setYear] = useState(() => {
    const d = dynasties.find((x) => x.id === initialDynasty)
    return d ? d.start : -221
  })

  const selected = dynasties.find((d) => d.id === dynId) || dynasties[0]
  const era = dynastyByYear(year) // 滑块年份对应的朝代（乱世为 null）

  useEffect(() => {
    onTheme(`theme-${dynId}`)
  }, [dynId, onTheme])

  const pick = (id) => {
    const d = dynasties.find((x) => x.id === id)
    setDynId(id)
    if (d) setYear(d.start)
  }

  const dynastyEvents = events
    .filter((e) => e.dynasty === dynId)
    .sort((a, b) => a.year - b.year)

  const banner = era || {
    name: '乱世',
    fullName: '过渡时期 / 群雄割据',
    themeName: '水墨',
    motto: '天下扰攘，英雄辈出',
    intro:
      '此刻没有统一的中原政权：朝代更迭的缝隙里，群雄逐鹿、生灵涂炭，也在酝酿着下一轮大一统。',
    color: '#a89e8d',
    capital: '—',
    area: null,
    population: null
  }

  return (
    <>
      <section
        className="dynasty-banner"
        style={{ background: `linear-gradient(120deg, ${banner.color} 0%, #16181c 100%)` }}
      >
        <div className="dynasty-banner__name">{banner.fullName}</div>
        <div className="dynasty-banner__years">
          {fmtYear(year)} · {banner.themeName} 主题
        </div>
        <p className="dynasty-banner__desc">
          「{banner.motto}」—— {banner.intro}
        </p>
        <div className="dynasty-banner__chips">
          <span className="dynasty-banner__chip">都城 {banner.capital}</span>
          <span className="dynasty-banner__chip">
            版图约 {banner.area ? `${banner.area} 万km²` : '—'}
          </span>
          <span className="dynasty-banner__chip">
            人口峰值约 {banner.population ? `${banner.population.toLocaleString()} 万` : '—'}
          </span>
        </div>
      </section>

      <div className="year-slider">
        <div className="year-readout">
          {fmtYear(year)}
          <br />
          <small>{banner.fullName}</small>
        </div>
        <input
          className="year-slider__input"
          type="range"
          min={YEAR_MIN}
          max={YEAR_MAX}
          step={1}
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          aria-label="年份滑块"
        />
      </div>

      <div className="map-panel">
        <div className="map-panel__title">🗺 疆域色块示意（拖动滑块，看两千年版图变化）</div>
        <div className="map-panel__note">
          以省级区域近似着色，非精确边界；乱世年份显示无统一政权状态。
        </div>
        <MapPanel dynasty={era} year={year} />
        <div className="map-legend">
          <span className="map-legend__item">
            <span className="map-legend__swatch" style={{ background: era?.color || '#8a8070' }} />
            {banner.fullName}势力范围（示意）
          </span>
          <span className="map-legend__item">
            <span className="map-legend__swatch" style={{ background: '#2b3038' }} />
            未列入示意范围
          </span>
        </div>
      </div>

      <div className="timeline-layout">
        <aside className="timeline-rail">
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8, letterSpacing: '0.1em' }}>
            选择朝代
          </div>
          {dynasties.map((d) => (
            <div key={d.id} className="tl-block">
              <button
                className={`tl-block__btn ${d.id === dynId ? 'active' : ''}`}
                onClick={() => pick(d.id)}
              >
                <span className="tl-block__dot" style={{ background: d.color }} />
                <span>
                  <span className="tl-block__name">{d.name}</span>
                  <br />
                  <span className="tl-block__years">
                    {fmtYear(d.start)}—{fmtYear(d.end)}
                  </span>
                </span>
              </button>
            </div>
          ))}
        </aside>

        <div className="tl-events">
          <h3 style={{ marginBottom: 10 }}>
            {selected.fullName}大事记（{dynastyEvents.length} 件）
          </h3>
          {dynastyEvents.length === 0 && <div className="empty-hint">暂无事件数据</div>}
          {dynastyEvents.map((ev) => (
            <article key={ev.id} className="tl-event">
              <span className="tl-event__year">{fmtYear(ev.year)}</span>
              <h4 className="tl-event__title">{ev.title}</h4>
              <div className="tl-event__meta">
                {ev.place} · {ev.people}
              </div>
              <div className="tl-event__detail">起因：{ev.cause}</div>
              <div className="tl-event__detail">影响：{ev.effect}</div>
              {ev.fun && <div className="tl-event__fun">有意思：{ev.fun}</div>}
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
