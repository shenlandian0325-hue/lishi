import { useMemo, useState } from 'react'
import emperorEras, { countEmperors, fmtReign } from '../data/emperors'

export default function EmperorsView() {
  const [eraId, setEraId] = useState('all')
  const total = countEmperors()

  const eras = useMemo(() => {
    if (eraId === 'all') return emperorEras
    return emperorEras.filter((e) => e.id === eraId)
  }, [eraId])

  const filters = useMemo(
    () => [
      { id: 'all', label: '全部' },
      ...emperorEras.filter((e) => !e.gap).map((e) => ({ id: e.id, label: e.name }))
    ],
    []
  )

  return (
    <>
      <header className="emperors-hero">
        <p className="emperors-hero__kicker">EMPERORS · 帝系年表</p>
        <h2 className="emperors-hero__title">历代皇帝</h2>
        <p className="emperors-hero__sub">
          自秦始皇称帝，到宣统帝退位——按时间逐一排列本站主线各朝皇帝，附在位年份与重大史事。
          三国两晋南北朝、五代十国等分裂时期以过渡说明衔接。
        </p>
        <div className="emperors-hero__meta">
          <span>
            <b>{total}</b> 位皇帝
          </span>
          <span>
            <b>{emperorEras.filter((e) => !e.gap).length}</b> 个朝代段落
          </span>
          <span>
            <b>前221 — 1912</b> 帝制年代
          </span>
        </div>
      </header>

      <div className="guide-select emperors-filters">
        {filters.map((f) => (
          <button
            key={f.id}
            className={`guide-select__btn ${eraId === f.id ? 'active' : ''}`}
            onClick={() => setEraId(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="emperors-timeline">
        {eras.map((era) => (
          <section key={era.id} className={`emperors-era ${era.gap ? 'is-gap' : ''}`}>
            <div className="emperors-era__head" style={{ '--color': era.color }}>
              <h3>{era.fullName || era.name}</h3>
              <span>{era.span}</span>
            </div>

            {era.gap ? (
              <p className="emperors-gap__note">{era.note}</p>
            ) : (
              <ol className="emperors-list">
                {era.emperors.map((emp, idx) => (
                  <li key={`${era.id}-${emp.title}-${idx}`} className="emperor-card">
                    <div className="emperor-card__index" style={{ '--color': era.color }}>
                      {idx + 1}
                    </div>
                    <div className="emperor-card__body">
                      <div className="emperor-card__top">
                        <h4>
                          {emp.title}
                          <small>{emp.name}</small>
                        </h4>
                        <div className="emperor-card__reign">{fmtReign(emp.start, emp.end)}</div>
                      </div>
                      <ul className="emperor-card__events">
                        {emp.events.map((ev) => (
                          <li key={ev}>{ev}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </section>
        ))}
      </div>

      <p className="emperors-footnote">
        说明：在位年为通行约数；分裂政权皇帝未全部展开。史实以教材主流说法为准，供学习交流。
      </p>
    </>
  )
}
