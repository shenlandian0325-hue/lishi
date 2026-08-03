import { useEffect, useRef, useState } from 'react'
import * as echarts from 'echarts'
import { fmtYear } from '../data/dynasties'

const SUFFIX = /(省|市|自治区|特别行政区)$/

function shortName(name) {
  return name.replace(SUFFIX, '')
}

function matchProvince(list, geoName) {
  if (!list || list.length === 0) return false
  if (list.includes(geoName)) return true
  const short = shortName(geoName)
  return list.some((n) => n === short || shortName(n) === short)
}

/**
 * 模块一：疆域地图（色块示意）
 * 以中国 GeoJSON 为底图，将当前朝代的大致疆域省份以朝代主色高亮。
 */
export default function MapPanel({ dynasty, year }) {
  const ref = useRef(null)
  const chartRef = useRef(null)
  const [geoStatus, setGeoStatus] = useState('loading')
  const [names, setNames] = useState([])

  // 加载并注册中国地图
  useEffect(() => {
    let cancelled = false
    fetch(`${import.meta.env.BASE_URL}maps/china.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((geo) => {
        if (cancelled) return
        echarts.registerMap('china', geo)
        setNames(geo.features.map((f) => f.properties.name))
        setGeoStatus('ok')
      })
      .catch(() => {
        if (!cancelled) setGeoStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  // 渲染当前朝代疆域
  useEffect(() => {
    if (geoStatus !== 'ok' || !ref.current) return
    if (!chartRef.current) {
      chartRef.current = echarts.init(ref.current, 'dark')
      const onResize = () => chartRef.current?.resize()
      window.addEventListener('resize', onResize)
    }
    const provinces = dynasty?.provinces || []
    const color = dynasty?.color || '#d96a54'
    const data = names.map((n) => ({
      name: n,
      value: matchProvince(provinces, n) ? 1 : 0
    }))
    chartRef.current.setOption(
      {
        tooltip: {
          trigger: 'item',
          formatter: (p) => {
            const inTerritory = matchProvince(provinces, p.name)
            return (
              `${p.name}<br/>` +
              (inTerritory ? `✓ 属${dynasty?.name || ''}疆域范围（色块示意）` : '未列入本朝示意范围')
            )
          }
        },
        visualMap: { show: false, min: 0, max: 1, inRange: { color: ['#2b3038', color] } },
        series: [
          {
            name: '疆域示意',
            type: 'map',
            map: 'china',
            roam: true,
            selectedMode: false,
            label: { show: false, color: '#b5ad9f', fontSize: 10 },
            emphasis: {
              label: { show: true, fontSize: 12, fontWeight: 'bold' },
              itemStyle: { areaColor: color }
            },
            itemStyle: { borderColor: '#4c525b', borderWidth: 0.6 },
            data
          }
        ]
      },
      true
    )
  }, [geoStatus, names, dynasty])

  // 地图加载失败 → 纯文字/标签示意（离线兜底）
  if (geoStatus === 'error') {
    return (
      <div className="map-fallback">
        <p>地图数据加载失败（离线环境？），已切换为疆域色块示意。</p>
        <p style={{ marginTop: 8 }}>
          当前朝代：<b>{dynasty?.fullName}</b>（{dynasty?.themeName} 主题）· {fmtYear(year)}
        </p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 14, flexWrap: 'wrap' }}>
          {(dynasty?.provinces || []).slice(0, 16).map((p) => (
            <span key={p} className="tag" style={{ color: dynasty?.color }}>
              {shortName(p)}
            </span>
          ))}
          {(dynasty?.provinces || []).length > 16 && (
            <span className="tag" style={{ color: dynasty?.color }}>
              等 {dynasty.provinces.length} 个省级区域
            </span>
          )}
        </div>
      </div>
    )
  }

  return (
    <div style={{ position: 'relative' }}>
      <div ref={ref} style={{ width: '100%', height: 460 }} />
      {geoStatus === 'loading' && (
        <div className="map-fallback" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', background: 'rgba(33,38,45,0.85)' }}>
          地图数据加载中…
        </div>
      )}
    </div>
  )
}
