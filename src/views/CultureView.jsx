import { useEffect, useState } from 'react'
import dynasties, { fmtYear } from '../data/dynasties'
import { persons } from '../data/persons'
import { getCulture } from '../data/culture'
import { events } from '../data/events'
import CapitalMap from '../components/CapitalMap.jsx'

const WORLD = [
  {
    when: '秦（前221—前207）',
    china: '秦始皇统一六国，郡县制奠定中央集权',
    world: '罗马共和国正于地中海扩张，亚历山大帝国已分裂为希腊化诸国'
  },
  {
    when: '汉（前202—220）',
    china: '丝绸之路贯通欧亚，造纸术问世',
    world: '罗马帝国（前27—476）同期强盛，两大帝国分踞欧亚大陆两端，遥相辉映'
  },
  {
    when: '唐（618—907）',
    china: '开元盛世，长安城人口百万，万国来朝',
    world: '阿拉伯帝国（632—1258）鼎盛，与唐在中亚交锋；欧洲深陷中世纪'
  },
  {
    when: '宋（960—1279）',
    china: '交子、活字印刷、指南针，市井繁华',
    world: '欧洲十字军东征（1096—1291），大学兴起、城市复兴，文艺复兴已在酝酿'
  },
  {
    when: '元（1271—1368）',
    china: '行省制创立，驿路横贯欧亚',
    world: '蒙古西征建立四大汗国，马可·波罗东游中国，欧亚首次连为一体'
  },
  {
    when: '明（1368—1644）',
    china: '郑和七下西洋，紫禁城落成',
    world: '1492 年哥伦布发现新大陆，大航海时代开启，世界秩序开始重塑'
  },
  {
    when: '清（1636—1912）',
    china: '康乾盛世疆域空前，随后遭遇"三千年未有之大变局"',
    world: '工业革命从英国席卷全球，西方列强东侵，东亚朝贡体系崩溃'
  },
  {
    when: '民国（1912—1949）',
    china: '共和初立、救亡图存，走向人民当家作主',
    world: '两次世界大战重塑世界，殖民体系瓦解，中国成为安理会常任理事国'
  }
]

const TABS = [
  { key: 'overview', label: '总览名片' },
  { key: 'dress', label: '官服图鉴' },
  { key: 'events', label: '帝后大事' },
  { key: 'tech', label: '科技发展' },
  { key: 'capital', label: '都城位置' },
  { key: 'persons', label: '人物生平' }
]

function SafeImg({ src, alt, className, onZoom }) {
  const [ok, setOk] = useState(true)
  const zoomable = Boolean(onZoom && src)

  useEffect(() => {
    setOk(true)
  }, [src])

  if (!src || !ok) {
    return <div className={`img-fallback ${className || ''}`} aria-label={alt || ''} />
  }

  const open = () => onZoom?.({ src, alt: alt || '' })

  return (
    <img
      className={`${className || ''} ${zoomable ? 'is-zoomable' : ''}`.trim()}
      src={src}
      alt={alt}
      loading="eager"
      onError={() => setOk(false)}
      onClick={zoomable ? open : undefined}
      onKeyDown={
        zoomable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                open()
              }
            }
          : undefined
      }
      role={zoomable ? 'button' : undefined}
      tabIndex={zoomable ? 0 : undefined}
      title={zoomable ? '点击放大查看' : undefined}
    />
  )
}

function ImageLightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div className="img-lightbox" role="dialog" aria-modal="true" aria-label={item.alt || '图片预览'} onClick={onClose}>
      <button type="button" className="img-lightbox__close" aria-label="关闭" onClick={onClose}>
        ×
      </button>
      <figure className="img-lightbox__figure" onClick={(e) => e.stopPropagation()}>
        <img className="img-lightbox__img" src={item.src} alt={item.alt || ''} />
        {item.alt ? <figcaption className="img-lightbox__caption">{item.alt}</figcaption> : null}
      </figure>
    </div>
  )
}

export default function CultureView() {
  const [dynId, setDynId] = useState('qin')
  const [tab, setTab] = useState('overview')
  const [lightbox, setLightbox] = useState(null)

  const d = dynasties.find((x) => x.id === dynId) || dynasties[0]
  const culture = getCulture(d.id)
  const dynastyPersons = persons.filter((p) => p.dynasty.startsWith(d.name))
  const dynastyEvents = events.filter((e) => e.dynasty === d.id).slice(0, 6)
  const openZoom = (item) => setLightbox(item)

  return (
    <>
      <header className="culture-hero">
        <div className="culture-hero__copy">
          <p className="culture-hero__kicker">CULTURE ATLAS · 文明名片</p>
          <h2 className="culture-hero__title">文化图鉴</h2>
          <p className="culture-hero__sub">
            文物配图、官服等级、帝后大事、科技脉络与都城坐标——把八个时代摊开成一张可翻阅的图鉴。
          </p>
        </div>
        <div className="culture-hero__visual" style={{ '--color': d.color }}>
          <SafeImg
            src={culture?.cover}
            alt={`${d.fullName}封面`}
            className="culture-hero__img"
            onZoom={openZoom}
          />
          <div className="culture-hero__caption">
            <b>{d.name}</b>
            <span>{d.themeName} · {d.motto}</span>
          </div>
        </div>
      </header>

      <div className="guide-select culture-dynasty-select">
        {dynasties.map((item) => (
          <button
            key={item.id}
            className={`guide-select__btn ${item.id === dynId ? 'active' : ''}`}
            style={{ '--color': item.color }}
            onClick={() => setDynId(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="tabs culture-tabs">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={`tab-btn ${tab === t.key ? 'active' : ''}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <section className="section" style={{ marginTop: 8 }}>
          <article className="culture-spotlight" style={{ '--color': d.color }}>
            <div className="culture-spotlight__media">
              <SafeImg
                src={culture?.cover}
                alt={d.fullName}
                className="culture-spotlight__cover"
                onZoom={openZoom}
              />
            </div>
            <div className="culture-spotlight__body">
              <div className="culture-spotlight__meta">
                {fmtYear(d.start)} — {fmtYear(d.end)} · 都城 {d.capital}
              </div>
              <h3>{d.fullName}</h3>
              <p className="culture-spotlight__intro">{d.intro}</p>
              <p className="poem culture-spotlight__poem">
                「{d.poem.text}」—— {d.poem.author}
              </p>
              <div className="culture-spotlight__chips">
                <span className="tag">{d.themeName}</span>
                <span className="tag">版图约 {d.area} 万km²</span>
                <span className="tag">人口峰值约 {d.population.toLocaleString()} 万</span>
              </div>
            </div>
          </article>

          <div className="relic-grid">
            {(culture?.relics || d.relics.map((name) => ({ name, src: '', note: '' }))).map((r) => (
              <figure key={r.name} className="relic-card">
                <SafeImg src={r.src} alt={r.name} className="relic-card__img" onZoom={openZoom} />
                <figcaption>
                  <b>{r.name}</b>
                  <span>{r.note || '本朝代表性文物 / 遗存'}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="culture-list culture-list--panel">
            <div className="culture-list__item">
              <b>国宝</b>
              {d.relics.join('、')}
            </div>
            <div className="culture-list__item">
              <b>帝后</b>
              {d.emperors.map((e) => `${e.title}·${e.name} → ${e.empress}`).join('；')}
            </div>
            <div className="culture-list__item">
              <b>科技关键词</b>
              {d.tech.join('、')}
            </div>
          </div>
        </section>
      )}

      {tab === 'dress' && culture && (
        <section className="section" style={{ marginTop: 8 }}>
          <div className="dress-panel" style={{ '--color': d.color }}>
            <div className="dress-panel__visual">
              <SafeImg
                src={culture.dress.image}
                alt={culture.dress.name}
                className="dress-panel__img"
                onZoom={openZoom}
              />
              <div className="dress-swatches">
                {culture.dress.ranks.map((r) => (
                  <div key={r.rank} className="dress-swatch" style={{ '--swatch': r.color }}>
                    <span className="dress-swatch__chip" />
                    <div>
                      <b>{r.rank}</b>
                      <small>{r.cloth}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="dress-panel__copy">
              <p className="dress-panel__kicker">官服与服饰等级</p>
              <h3>{culture.dress.name}</h3>
              <p className="dress-panel__motto">「{culture.dress.motto}」</p>
              <p>{culture.dress.desc}</p>
              <ul className="guide-list" style={{ marginTop: 16 }}>
                {culture.dress.ranks.map((r) => (
                  <li key={r.rank}>
                    <b>{r.rank}</b>：{r.cloth}——{r.note}
                  </li>
                ))}
              </ul>
              <div className="guide-section" style={{ marginTop: 18 }}>
                <div className="guide-section__title">穿越穿搭提示</div>
                <ul className="guide-list">
                  {d.travel.clothing.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {tab === 'events' && (
        <section className="section" style={{ marginTop: 8 }}>
          <div className="section__head">
            <h3 className="section__title" style={{ fontSize: 20 }}>皇帝著名事件</h3>
            <p className="section__sub">{d.fullName}代表性帝后事迹与转折点</p>
          </div>
          <div className="event-feature-grid">
            {(culture?.famousEvents || []).map((ev) => (
              <article key={ev.title + ev.year} className="event-feature" style={{ '--color': d.color }}>
                <div className="event-feature__year">{ev.year}</div>
                <div className="event-feature__who">{ev.emperor}</div>
                <h4>{ev.title}</h4>
                <p>{ev.desc}</p>
              </article>
            ))}
          </div>

          <div className="section__head" style={{ marginTop: 36 }}>
            <h3 className="section__title" style={{ fontSize: 18 }}>本朝更多大事记</h3>
          </div>
          <div className="tl-events">
            {dynastyEvents.map((ev) => (
              <article key={ev.id} className="tl-event">
                <div className="tl-event__year">{fmtYear(ev.year)}</div>
                <div className="tl-event__title">{ev.title}</div>
                <div className="tl-event__meta">
                  {ev.place} · {ev.people}
                </div>
                <div className="tl-event__detail">
                  {ev.cause} —— {ev.effect}
                </div>
                {ev.fun && <div className="tl-event__fun">{ev.fun}</div>}
              </article>
            ))}
          </div>
        </section>
      )}

      {tab === 'tech' && (
        <section className="section" style={{ marginTop: 8 }}>
          <div className="section__head">
            <h3 className="section__title" style={{ fontSize: 20 }}>科技发展</h3>
            <p className="section__sub">制度、工具与知识生产——看一个时代如何「变强」</p>
          </div>
          <div className="tech-timeline">
            {(culture?.techDetail || d.tech.map((name) => ({ name, year: '', desc: '' }))).map((t) => (
              <article key={t.name} className="tech-item" style={{ '--color': d.color }}>
                <div className="tech-item__year">{t.year || d.name}</div>
                <h4>{t.name}</h4>
                <p>{t.desc || '详见本朝科技关键词。'}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {tab === 'capital' && culture && (
        <section className="section" style={{ marginTop: 8 }}>
          <div className="section__head">
            <h3 className="section__title" style={{ fontSize: 20 }}>都城位置</h3>
            <p className="section__sub">
              地图标注为约略坐标示意；今址便于对照现代地理。
            </p>
          </div>
          <div className="map-panel">
            <CapitalMap capitals={culture.capitals} color={d.color} />
          </div>
          <div className="capital-detail-grid">
            {culture.capitals.map((c) => (
              <article key={c.name + c.period} className="capital-detail" style={{ '--color': d.color }}>
                <h4>{c.name}</h4>
                <div className="capital-detail__meta">
                  今 {c.modern} · {c.period}
                </div>
                <p>{c.note}</p>
                <div className="capital-detail__coords">
                  约 {c.lng.toFixed(2)}°E，{c.lat.toFixed(2)}°N
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {tab === 'persons' && (
        <section className="section" style={{ marginTop: 8 }}>
          <div className="section__head">
            <h3 className="section__title" style={{ fontSize: 20 }}>皇帝与人物生平</h3>
            <p className="section__sub">介绍 + 生平简介，点击可展开问答</p>
          </div>
          <div className="person-grid person-grid--rich">
            {dynastyPersons.map((p) => (
              <PersonBioCard key={p.id} person={p} color={d.color} />
            ))}
            {dynastyPersons.length === 0 && (
              <div className="empty-hint">本朝人物卡将陆续补充</div>
            )}
          </div>
        </section>
      )}

      <section className="section">
        <div className="section__head">
          <h3 className="section__title" style={{ fontSize: 20 }}>同时代的世界</h3>
          <p className="section__sub">把中国放进世界史坐标系，才知道每一步的分量</p>
        </div>
        <div className="compare-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th>中国</th>
                <th>中华文明</th>
                <th>世界</th>
              </tr>
            </thead>
            <tbody>
              {WORLD.map((w) => (
                <tr key={w.when}>
                  <td>{w.when}</td>
                  <td>{w.china}</td>
                  <td>{w.world}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ImageLightbox item={lightbox} onClose={() => setLightbox(null)} />
    </>
  )
}

function PersonBioCard({ person, color }) {
  const [open, setOpen] = useState(false)
  return (
    <article
      className={`person-card person-card--bio ${open ? 'is-open' : ''}`}
      style={{ '--color': color }}
      onClick={() => setOpen((v) => !v)}
    >
      <div className="person-card__name">{person.name}</div>
      <div className="person-card__life">
        {person.life} · {person.dynasty} · {person.title}
      </div>
      <p className="person-card__intro">{person.intro}</p>
      <div className="person-card__tags">
        {person.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
      {open ? (
        <div className="person-card__bio-block">
          <div className="guide-section__title">生平简介</div>
          <p className="person-card__bio">{person.bio}</p>
          {person.empress && (
            <p className="person-card__empress">后妃 / 伴侣：{person.empress}</p>
          )}
          <div className="qa-block">
            {person.qa.map((qa, i) => (
              <div key={i} className="qa-item">
                <div className="qa-item__q">{qa.q}</div>
                <div className="qa-item__a">{qa.a}</div>
              </div>
            ))}
            <div className="qa-item">
              <div className="qa-item__q">穿越守则</div>
              <div className="qa-item__a">{person.rule}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="person-card__more">点击展开生平与问答 →</div>
      )}
    </article>
  )
}
