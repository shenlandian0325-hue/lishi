/**
 * 补下失败项：已知文件名 + 长延迟
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '../public/images')
const UA = 'HuaxiaHistorySite/1.0 (educational static site; local-dev)'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const items = [
  // 已知存在
  { outs: ['song-cover.jpg', 'relic-song-qingming.jpg', 'dress-song.jpg'], title: 'File:Along the River During the Qingming Festival (Qing Court Version).jpg' },
  { outs: ['relic-tang-scroll.jpg'], title: 'File:Emperor Taizong Receiving the Tibetan Envoy(Bunian Tu).jpg' },
  { outs: ['relic-qin-chariot.jpg'], title: 'File:Qin dynasty bronze chariot and horses.jpg' },
  { outs: ['relic-han-jade.jpg'], title: 'File:Jade burial suit of the King of Chu.jpg' },
  { outs: ['relic-song-ru.jpg'], title: 'File:Ru ware bowl with metal rim, Palace Museum.jpg' },
  { outs: ['relic-yuan-dadu.jpg'], title: 'File:Deshengmen 2006.jpg' },
  { outs: ['relic-ming-vase.jpg'], title: 'File:Ming vase BM OA+.1160.jpg' },
  { outs: ['relic-qing-robe.jpg', 'dress-qing.jpg'], title: 'File:Empress Dowager Cixi by Katharine A. Carl.jpg' },
  { outs: ['relic-minguo-suit.jpg', 'dress-minguo.jpg'], title: 'File:Sun Yat-sen in Zhongshan suit.jpg' },
  { outs: ['relic-minguo-gate.jpg'], title: 'File:Tiananmen Square Gate of Heavenly Peace.jpg' },
  // 备用搜索关键词
]

async function byTitle(title) {
  const api =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query', format: 'json', titles: title,
      prop: 'imageinfo', iiprop: 'url|mime|size', iiurlwidth: '960'
    })
  const res = await fetch(api, { headers: { 'User-Agent': UA } })
  if (res.status === 429) throw new Error('rate')
  const data = await res.json()
  const page = Object.values(data.query?.pages || {})[0]
  if (page?.missing != null || !page?.imageinfo?.[0]) throw new Error(`missing ${title}`)
  return page.imageinfo[0].thumburl || page.imageinfo[0].url
}

async function bySearch(q) {
  const api =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query', format: 'json', list: 'search', srsearch: q, srnamespace: '6', srlimit: '6'
    })
  const res = await fetch(api, { headers: { 'User-Agent': UA } })
  if (res.status === 429) throw new Error('rate')
  const data = await res.json()
  for (const hit of data.query?.search || []) {
    try {
      await sleep(600)
      return { title: hit.title, url: await byTitle(hit.title) }
    } catch { /* next */ }
  }
  throw new Error(`no hit ${q}`)
}

async function save(url, out) {
  const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow' })
  if (res.status === 429) throw new Error('rate')
  if (!res.ok) throw new Error(`dl ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.length < 4000) throw new Error(`small ${buf.length}`)
  fs.writeFileSync(path.join(outDir, out), buf)
  return buf.length
}

const fallbacks = [
  { outs: ['relic-han-jade.jpg'], q: 'jade burial suit' },
  { outs: ['relic-song-ru.jpg'], q: 'Ru ware bowl' },
  { outs: ['relic-yuan-dadu.jpg'], q: 'Deshengmen Beijing' },
  { outs: ['relic-ming-vase.jpg'], q: 'Ming porcelain blue white' },
  { outs: ['relic-qing-robe.jpg', 'dress-qing.jpg'], q: 'Qing dynasty robe' },
  { outs: ['relic-minguo-suit.jpg', 'dress-minguo.jpg'], q: 'Sun Yat-sen' },
  { outs: ['relic-minguo-gate.jpg'], q: 'Tiananmen Gate' },
  { outs: ['song-cover.jpg', 'relic-song-qingming.jpg', 'dress-song.jpg'], q: 'Qingming Shanghe' }
]

for (const item of items) {
  try {
    await sleep(1200)
    const url = await byTitle(item.title)
    for (const out of item.outs) {
      // skip if already decent size
      const p = path.join(outDir, out)
      if (fs.existsSync(p) && fs.statSync(p).size > 20000 && !out.includes('song')) {
        console.log(`SKIP exists ${out}`)
        continue
      }
      await sleep(800)
      const n = await save(url, out)
      console.log(`OK ${out} (${n})`)
    }
  } catch (e) {
    console.error(`FAIL title ${item.title}: ${e.message}`)
    if (e.message === 'rate') await sleep(8000)
  }
}

for (const job of fallbacks) {
  const need = job.outs.some((o) => {
    const p = path.join(outDir, o)
    return !fs.existsSync(p) || fs.statSync(p).size < 20000
  })
  if (!need) continue
  try {
    await sleep(2000)
    const { title, url } = await bySearch(job.q)
    for (const out of job.outs) {
      await sleep(800)
      const n = await save(url, out)
      console.log(`OK ${out} <- ${title} (${n})`)
    }
  } catch (e) {
    console.error(`FAIL search ${job.q}: ${e.message}`)
    if (e.message === 'rate') await sleep(10000)
  }
}

console.log('done')
