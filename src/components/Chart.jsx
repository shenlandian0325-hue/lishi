import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'

/**
 * ECharts 通用封装组件
 * @param {object} option ECharts 配置项
 * @param {number} height 高度（px）
 */
export default function Chart({ option, height = 320 }) {
  const ref = useRef(null)
  const chartRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    // 清理残留实例（Strict Mode 二次挂载 / HMR）
    echarts.getInstanceByDom(el)?.dispose()

    const chart = echarts.init(el, 'dark')
    chartRef.current = chart
    if (option) {
      chart.setOption(option, true)
    }

    const onResize = () => chart.resize()
    window.addEventListener('resize', onResize)
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null
    ro?.observe(el)

    return () => {
      window.removeEventListener('resize', onResize)
      ro?.disconnect()
      chart.dispose()
      if (chartRef.current === chart) chartRef.current = null
    }
    // 仅挂载时创建实例；option 变更由下方 effect 处理
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const chart = chartRef.current
    if (!chart || !option) return
    chart.setOption(option, true)
    requestAnimationFrame(() => chart.resize())
  }, [option])

  return <div ref={ref} style={{ width: '100%', height }} />
}
