import { useEffect, useRef, useState } from 'react'

/**
 * 都城位置示意：在中国地图上标注当前朝代都城
 */
export default function CapitalMap({ capitals = [], color = '#d96a54', height = 360 }) {
  const ref = useRef(null)
  const chartRef = useRef(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false
    let resizeHandler = null

    Promise.all([
      import('echarts'),
      fetch(`${import.meta.env.BASE_URL}maps/china.json`).then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
    ])
      .then(([echarts, geo]) => {
        if (cancelled || !ref.current) return
        echarts.registerMap('china', geo)
        if (!chartRef.current) {
          chartRef.current = echarts.init(ref.current, 'dark')
          resizeHandler = () => chartRef.current?.resize()
          window.addEventListener('resize', resizeHandler)
        }

        const points = (capitals || []).map((c) => ({
          name: c.name,
          value: [c.lng, c.lat, 1],
          modern: c.modern,
          period: c.period,
          note: c.note
        }))

        chartRef.current.setOption(
          {
            tooltip: {
              trigger: 'item',
              formatter: (p) => {
                if (p.seriesType === 'effectScatter' || p.seriesType === 'scatter') {
                  const d = p.data
                  return `<b>${d.name}</b><br/>今址：${d.modern || '—'}<br/>${d.period || ''}<br/>${d.note || ''}`
                }
                return p.name
              }
            },
            geo: {
              map: 'china',
              roam: true,
              zoom: 1.15,
              itemStyle: {
                areaColor: '#2b3038',
                borderColor: '#4c525b',
                borderWidth: 0.6
              },
              emphasis: {
                itemStyle: { areaColor: '#3a414b' },
                label: { show: false }
              }
            },
            series: [
              {
                type: 'effectScatter',
                coordinateSystem: 'geo',
                data: points,
                symbolSize: 14,
                showEffectOn: 'render',
                rippleEffect: { brushType: 'stroke', scale: 3.2 },
                itemStyle: { color, shadowBlur: 12, shadowColor: color },
                label: {
                  show: true,
                  formatter: '{b}',
                  position: 'right',
                  color: '#e8e2d6',
                  fontSize: 12
                }
              }
            ]
          },
          true
        )
        setStatus('ok')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })

    return () => {
      cancelled = true
      if (resizeHandler) window.removeEventListener('resize', resizeHandler)
    }
  }, [capitals, color])

  if (status === 'error') {
    return (
      <div className="map-fallback">
        <p>都城地图加载失败，改为列表示意：</p>
        <ul className="guide-list" style={{ marginTop: 12, textAlign: 'left', maxWidth: 420, marginInline: 'auto' }}>
          {capitals.map((c) => (
            <li key={c.name + c.period}>
              <b>{c.name}</b>（{c.modern}）· {c.period}
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div style={{ position: 'relative' }}>
      <div ref={ref} style={{ width: '100%', height }} />
      {status === 'loading' && (
        <div
          className="map-fallback"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            background: 'rgba(33,38,45,0.85)'
          }}
        >
          都城地图加载中…
        </div>
      )}
    </div>
  )
}
