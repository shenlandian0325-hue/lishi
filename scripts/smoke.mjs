// 冒烟测试：通过 Vite 模块加载器验证全部源码模块可正常加载、数据完整
import { createServer } from 'vite'
import { readFileSync } from 'node:fs'

const server = await createServer({ server: { middlewareMode: true }, logLevel: 'error' })

const results = {}
try {
  const dynasties = (await server.ssrLoadModule('/src/data/dynasties.js')).default
  const events = (await server.ssrLoadModule('/src/data/events.js')).events
  const persons = (await server.ssrLoadModule('/src/data/persons.js')).persons
  const charts = (await server.ssrLoadModule('/src/data/charts.js'))
  const emperorsMod = await server.ssrLoadModule('/src/data/emperors.js')
  results.dynasties = dynasties.length
  results.events = events.length
  results.persons = persons.length
  results.emperors = emperorsMod.countEmperors()
  results.emperorEras = emperorsMod.emperorEras.length
  results.charts = ['populationData', 'areaData', 'reignData', 'warWaveData', 'capitals'].map(
    (k) => `${k}=${charts[k].length}`
  )

  // 校验数据一致性
  const ids = new Set(dynasties.map((d) => d.id))
  results.dynastyIds = [...ids].join(',')
  const badEvents = events.filter((e) => !ids.has(e.dynasty))
  results.badEventDynasty = badEvents.length
  const travelKeys = ['food', 'clothing', 'etiquette', 'taboo', 'survival']
  const badTravel = dynasties.filter((d) => travelKeys.some((k) => !Array.isArray(d.travel?.[k]) || d.travel[k].length === 0))
  results.badTravel = badTravel.map((d) => d.name).join(',') || 'none'
  const personIds = new Set(persons.map((p) => p.id))
  const badRef = dynasties.filter((d) => (d.persons || []).some((pid) => !personIds.has(pid)))
  results.badPersonRef = badRef.map((d) => d.name).join(',') || 'none'

  // 加载全部视图/组件（验证 JSX 转换无误）
  for (const m of [
    '/src/App.jsx', '/src/components/Chart.jsx', '/src/components/MapPanel.jsx',
    '/src/components/CapitalMap.jsx', '/src/components/Nav.jsx', '/src/views/Home.jsx',
    '/src/views/TimelineView.jsx', '/src/views/InsightView.jsx', '/src/views/TravelView.jsx',
    '/src/views/CultureView.jsx', '/src/views/EmperorsView.jsx', '/src/data/culture.js'
  ]) {
    await server.ssrLoadModule(m)
    results[m.replace('/src/', '')] = 'ok'
  }

  // 地图 GeoJSON 校验 + 省份匹配度
  const geo = JSON.parse(readFileSync('public/maps/china.json', 'utf8'))
  const geoNames = geo.features.map((f) => f.properties.name)
  results.geoProvinces = geoNames.length
  const norm = (s) => String(s).replace(/(省|市|自治区|特别行政区)$/, '')
  let unmatched = []
  for (const d of dynasties) {
    for (const p of d.provinces) {
      if (!geoNames.some((g) => g === p || norm(g) === norm(p))) unmatched.push(`${d.name}:${p}`)
    }
  }
  results.unmatchedProvinces = unmatched.length ? unmatched.join(' | ') : 'none'
} catch (e) {
  results.ERROR = String(e && e.stack || e)
}

await server.close()
console.log(JSON.stringify(results, null, 2))
