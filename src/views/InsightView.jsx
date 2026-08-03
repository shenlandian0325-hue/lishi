import Chart from '../components/Chart.jsx'
import {
  populationData,
  areaData,
  reignData,
  warWaveData,
  capitals,
  warFreqData
} from '../data/charts.js'

const COLORS = ['#a29a8a', '#d96a54', '#d4ab38', '#4faaa3', '#6488c9', '#e2604e', '#ddab2e', '#7288ad']

const fmtWan = (v) => (v >= 10000 ? `${(v / 10000).toFixed(1)}万` : v)

const popOption = {
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' },
    formatter: (ps) => `${ps[0].name}<br/>人口峰值：${ps[0].value.toLocaleString()} 万人`
  },
  grid: { left: 52, right: 20, top: 26, bottom: 32 },
  xAxis: { type: 'category', data: populationData.map((d) => d.name), axisLabel: { fontSize: 12 } },
  yAxis: { type: 'value', name: '万人', axisLabel: { formatter: fmtWan } },
  series: [
    {
      type: 'bar',
      barWidth: 34,
      data: populationData.map((d, i) => ({
        value: d.value,
        itemStyle: { color: COLORS[i % COLORS.length], borderRadius: [6, 6, 0, 0] }
      })),
      label: { show: true, position: 'top', formatter: (p) => p.value.toLocaleString(), fontSize: 11 }
    }
  ]
}

const areaOption = {
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' },
    formatter: (ps) => `${ps[0].name}<br/>版图面积：约 ${ps[0].value} 万km²`
  },
  grid: { left: 52, right: 20, top: 26, bottom: 32 },
  xAxis: { type: 'category', data: areaData.map((d) => d.name), axisLabel: { fontSize: 12 } },
  yAxis: { type: 'value', name: '万km²' },
  series: [
    {
      type: 'bar',
      barWidth: 34,
      data: areaData.map((d, i) => ({
        value: d.value,
        itemStyle: { color: COLORS[i % COLORS.length], borderRadius: [6, 6, 0, 0] }
      })),
      label: { show: true, position: 'top', fontSize: 11 }
    }
  ]
}

const reignOption = {
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  grid: { left: 116, right: 44, top: 12, bottom: 26 },
  xAxis: { type: 'value', name: '在位年数' },
  yAxis: { type: 'category', data: reignData.map((d) => d.name), axisLabel: { fontSize: 12 } },
  series: [
    {
      type: 'bar',
      barWidth: 15,
      data: reignData.map((d, i) => ({
        value: d.value,
        itemStyle: { color: COLORS[i % COLORS.length], borderRadius: [0, 6, 6, 0] }
      })),
      label: { show: true, position: 'right', fontSize: 11 }
    }
  ]
}

const warFreqOption = {
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  grid: { left: 150, right: 44, top: 12, bottom: 26 },
  xAxis: { type: 'value', name: '战乱年份（约）' },
  yAxis: { type: 'category', data: warFreqData.map((d) => d.name), axisLabel: { fontSize: 12 } },
  series: [
    {
      type: 'bar',
      barWidth: 14,
      data: warFreqData.map((d, i) => ({
        value: d.value,
        itemStyle: { color: COLORS[i % COLORS.length], borderRadius: [0, 6, 6, 0] }
      })),
      label: { show: true, position: 'right', fontSize: 11 }
    }
  ]
}

const warWaveOption = {
  tooltip: {
    trigger: 'axis',
    formatter: (ps) => {
      const p = ps[0]
      const y = p.axisValue
      const label = y < 0 ? `公元前 ${-y} 年` : y === 0 ? '公元元年' : `公元 ${y} 年`
      return `${label}<br/>战乱指数：${p.value}/10`
    }
  },
  grid: { left: 44, right: 24, top: 24, bottom: 36 },
  xAxis: {
    type: 'value',
    min: -221,
    max: 1949,
    axisLabel: { formatter: (v) => (v < 0 ? `前${-v}` : v) }
  },
  yAxis: { type: 'value', name: '战乱指数', max: 10 },
  series: [
    {
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 5,
      data: warWaveData,
      lineStyle: { width: 2.5, color: '#d96a54' },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(217,106,84,0.35)' },
            { offset: 1, color: 'rgba(217,106,84,0.03)' }
          ]
        }
      },
      markLine: {
        data: [{ yAxis: 5, name: '动荡线' }],
        lineStyle: { type: 'dashed', color: '#7a7468' },
        label: { formatter: '动荡线（5/10）' }
      }
    }
  ]
}

export default function InsightView() {
  return (
    <>
      <div className="section__head">
        <h2 className="section__title">数据洞察</h2>
        <p className="section__sub">
          把两千年压进几张图：人口、版图、皇帝任期与治乱循环。数据为约数，看趋势即可。
        </p>
      </div>

      <section className="section" style={{ marginTop: 16 }}>
        <div className="chart-grid">
          <div className="chart-card">
            <div className="chart-card__title">历代人口峰值</div>
            <div className="chart-card__desc">单位：万人。清中叶突破四亿，民国增至五亿四千万。</div>
            <Chart option={popOption} height={300} />
          </div>
          <div className="chart-card">
            <div className="chart-card__title">历代版图面积</div>
            <div className="chart-card__desc">单位：万km²。元朝疆域空前，宋朝版图相对局促。</div>
            <Chart option={areaOption} height={300} />
          </div>
          <div className="chart-card">
            <div className="chart-card__title">皇帝在位年数 TOP</div>
            <div className="chart-card__desc">康熙、乾隆在位均超 60 年，秦始皇帝位仅 11 年。</div>
            <Chart option={reignOption} height={320} />
          </div>
          <div className="chart-card">
            <div className="chart-card__title">历代战争年份合计</div>
            <div className="chart-card__desc">三国至南北朝是古代最漫长的乱世，几乎年年有战。</div>
            <Chart option={warFreqOption} height={320} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="chart-grid">
          <div className="chart-card chart-card--wide">
            <div className="chart-card__title">治乱循环波浪图</div>
            <div className="chart-card__desc">
              横轴为年份（前221—1949），纵轴为战乱指数（示意）。波峰处：秦末、汉末、安史之乱、靖康之变、明末、近代列强侵华。
            </div>
            <Chart option={warWaveOption} height={360} />
            <p style={{ fontSize: 13, color: '#a8a193', marginTop: 10 }}>
              规律很残酷：乱世平均二三十年，治世平均不到一百年。每次"治"都建立在"乱"的血泪之上，
              而每次"乱"又往往因"治"的松弛而起——读史者当记：居安思危。
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h3 className="section__title" style={{ fontSize: 20 }}>都城变迁</h3>
          <p className="section__sub">西安、洛阳、开封、杭州、北京——几座城市几乎承载了半部中国史；更细的坐标见「文化图鉴」</p>
        </div>
        <div className="capital-list">
          {capitals.map((c) => (
            <span key={c.dynasty + c.city} className="capital-item" title={c.note}>
              <b>{c.dynasty}</b>
              {c.city}
              <small style={{ display: 'block', color: '#7a7468', marginTop: 2 }}>{c.note}</small>
            </span>
          ))}
        </div>
      </section>
    </>
  )
}
