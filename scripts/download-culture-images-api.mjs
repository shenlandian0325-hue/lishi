/**
 * 用 Commons API 搜索正确文件名并下载
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '../public/images')
const UA = 'HuaxiaHistorySite/1.0 (educational; local-dev)'

const jobs = [
  { out: 'tang-cover.jpg', q: 'Tang sancai horse', also: ['relic-tang-sancai.jpg', 'dress-tang.jpg'] },
  { out: 'yuan-cover.jpg', q: 'Yuan dynasty blue and white porcelain', also: ['relic-yuan-porcelain.jpg', 'dress-yuan.jpg'] },
  { out: 'ming-cover.jpg', q: 'Forbidden City Meridian Gate', also: ['relic-ming-palace.jpg', 'dress-ming.jpg'] },
  { out: 'qing-cover.jpg', q: 'Forbidden City Jingshan view', also: ['relic-qing-palace.jpg'] },
  { out: 'minguo-cover.jpg', q: 'Sun Yat-sen portrait', also: [] },
  { out: 'relic-qin-chariot.jpg', q: 'Qin bronze chariot terracotta', also: [] },
  { out: 'relic-han-jade.jpg', q: 'jade burial suit Han', also: [] },
  { out: 'relic-tang-scroll.jpg', q: 'Emperor Taizong Bunian Tu', also: [] },
  { out: 'relic-song-ru.jpg', q: 'Ru ware bowl', also: [] },
  { out: 'relic-yuan-dadu.jpg', q: 'Deshengmen Beijing', also: [] },
  { out: 'relic-ming-vase.jpg', q: 'Ming dynasty blue and white vase', also: [] },
  { out: 'relic-qing-robe.jpg', q: 'Qing dynasty dragon robe', also: ['dress-qing.jpg'] },
  { out: 'relic-minguo-suit.jpg', q: 'Sun Yat-sen Zhongshan suit', also: ['dress-minguo.jpg'] },
  { out: 'relic-minguo-gate.jpg', q: 'Tiananmen Gate of Heavenly Peace', also: [] },
  { out: 'song-cover.jpg', q: 'Qingming Shanghe Tu Zhang Zeduan', also: ['relic-song-qingming.jpg', 'dress-song.jpg'] }
]

async function searchFile(q) {
  const api =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query',
      format: 'json',
      generator: 'search',
      gsrsearch: `filetype:bitmap ${q}`,
      gsrlimit: '5',
      prop: 'imageinfo',
      iiprop: 'url|size|mime',
      iiurlwidth: '960'
    })
  const res = await fetch(api, { headers: { 'User-Agent': UA } })
  if (!res.ok) throw new Error(`search HTTP ${res.status}`)
  const data = await res.json()
  const pages = Object.values(data.query?.pages || {})
  const hit = pages.find((p) => p.imageinfo?.[0]?.thumburl || p.imageinfo?.[0]?.url)
  if (!hit) throw new Error(`no result for ${q}`)
  const info = hit.imageinfo[0]
  return { title: hit.title, url: info.thumburl || info.url, mime: info.mime }
}

async function save(url, outName) {
  const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow' })
  if (!res.ok) throw new Error(`download HTTP ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.length < 5000) throw new Error(`too small ${buf.length}`)
  const outPath = path.join(outDir, outName)
  fs.writeFileSync(outPath, buf)
  return buf.length
}

const report = []
for (const job of jobs) {
  try {
    const found = await searchFile(job.q)
    const names = [job.out, ...(job.also || [])]
    for (const name of names) {
      const bytes = await save(found.url, name)
      report.push({ ok: true, name, from: found.title, bytes })
      console.log(`OK ${name} <- ${found.title} (${bytes})`)
    }
  } catch (e) {
    report.push({ ok: false, out: job.out, q: job.q, err: String(e.message || e) })
    console.error(`FAIL ${job.out}: ${e.message || e}`)
  }
}

console.log(JSON.stringify({ done: report.filter((r) => r.ok).length, fail: report.filter((r) => !r.ok) }, null, 2))
