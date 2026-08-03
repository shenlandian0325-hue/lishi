/**
 * 搜索 + 下载（带延迟，避免 429）
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '../public/images')
const UA = 'HuaxiaHistorySite/1.0 (educational static site; local-dev)'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const jobs = [
  { outs: ['tang-cover.jpg', 'relic-tang-sancai.jpg', 'dress-tang.jpg'], q: 'Tang Sancai Horse' },
  { outs: ['qing-cover.jpg', 'relic-qing-palace.jpg'], q: 'Forbidden City View from Coal Hill' },
  { outs: ['ming-cover.jpg', 'relic-ming-palace.jpg', 'dress-ming.jpg'], q: 'Sunset of the Forbidden City' },
  { outs: ['song-cover.jpg', 'relic-song-qingming.jpg', 'dress-song.jpg'], q: 'Qingming Festival Qing Court Version' },
  { outs: ['minguo-cover.jpg'], q: 'Sun Yat-sen' },
  { outs: ['relic-minguo-suit.jpg', 'dress-minguo.jpg'], q: 'Sun Yat-sen Zhongshan' },
  { outs: ['relic-han-jade.jpg'], q: 'jade burial suit' },
  { outs: ['relic-qin-chariot.jpg'], q: 'bronze chariot Terracotta Army' },
  { outs: ['relic-tang-scroll.jpg'], q: 'Bunian Tu Emperor Taizong' },
  { outs: ['relic-song-ru.jpg'], q: 'Ru ware' },
  { outs: ['yuan-cover.jpg', 'relic-yuan-porcelain.jpg', 'dress-yuan.jpg'], q: 'Yuan blue white porcelain' },
  { outs: ['relic-yuan-dadu.jpg'], q: 'Deshengmen' },
  { outs: ['relic-ming-vase.jpg'], q: 'Ming blue and white porcelain vase' },
  { outs: ['relic-qing-robe.jpg', 'dress-qing.jpg'], q: 'Qing imperial robe dragon' },
  { outs: ['relic-minguo-gate.jpg'], q: 'Tiananmen' }
]

async function search(q) {
  const api =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query',
      format: 'json',
      list: 'search',
      srsearch: q,
      srnamespace: '6',
      srlimit: '8'
    })
  const res = await fetch(api, { headers: { 'User-Agent': UA } })
  if (res.status === 429) throw new Error('rate limited')
  if (!res.ok) throw new Error(`search ${res.status}`)
  const data = await res.json()
  const titles = (data.query?.search || []).map((s) => s.title)
  if (!titles.length) throw new Error('no hits')
  return titles
}

async function imageUrl(title) {
  const api =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query',
      format: 'json',
      titles: title,
      prop: 'imageinfo',
      iiprop: 'url|mime|size',
      iiurlwidth: '960'
    })
  const res = await fetch(api, { headers: { 'User-Agent': UA } })
  if (!res.ok) throw new Error(`info ${res.status}`)
  const data = await res.json()
  const page = Object.values(data.query?.pages || {})[0]
  const info = page?.imageinfo?.[0]
  if (!info) throw new Error(`no info ${title}`)
  if (!(info.mime || '').startsWith('image/')) throw new Error(`not image ${info.mime}`)
  return info.thumburl || info.url
}

async function save(url, outName) {
  const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow' })
  if (!res.ok) throw new Error(`dl ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.length < 4000) throw new Error(`small ${buf.length}`)
  fs.writeFileSync(path.join(outDir, outName), buf)
  return buf.length
}

const report = []
for (const job of jobs) {
  try {
    await sleep(800)
    const titles = await search(job.q)
    let url = null
    let used = null
    for (const t of titles) {
      try {
        await sleep(350)
        url = await imageUrl(t)
        used = t
        break
      } catch {
        /* try next */
      }
    }
    if (!url) throw new Error('no usable file in results')
    for (const out of job.outs) {
      await sleep(350)
      const bytes = await save(url, out)
      report.push({ ok: true, out, from: used, bytes })
      console.log(`OK ${out} <- ${used} (${bytes})`)
    }
  } catch (e) {
    report.push({ ok: false, outs: job.outs, q: job.q, err: String(e.message || e) })
    console.error(`FAIL [${job.q}]: ${e.message || e}`)
    if (String(e.message).includes('rate')) await sleep(5000)
  }
}

console.log(JSON.stringify({
  ok: report.filter((r) => r.ok).length,
  fail: report.filter((r) => !r.ok)
}, null, 2))
