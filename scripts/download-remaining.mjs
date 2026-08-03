import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../public/images')
const UA = 'HuaxiaHistorySite/1.0 (educational; local-dev)'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function searchSave(q, outs) {
  const api =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query', format: 'json', list: 'search', srsearch: q, srnamespace: '6', srlimit: '10'
    })
  const res = await fetch(api, { headers: { 'User-Agent': UA } })
  if (!res.ok) throw new Error(`search ${res.status}`)
  const data = await res.json()
  for (const hit of data.query?.search || []) {
    await sleep(700)
    const infoApi =
      'https://commons.wikimedia.org/w/api.php?' +
      new URLSearchParams({
        action: 'query', format: 'json', titles: hit.title,
        prop: 'imageinfo', iiprop: 'url|mime|size', iiurlwidth: '1280'
      })
    const ir = await fetch(infoApi, { headers: { 'User-Agent': UA } })
    if (!ir.ok) continue
    const idata = await ir.json()
    const page = Object.values(idata.query?.pages || {})[0]
    const info = page?.imageinfo?.[0]
    if (!info || !(info.mime || '').startsWith('image/')) continue
    const url = info.thumburl || info.url
    await sleep(700)
    const dr = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow' })
    if (!dr.ok) continue
    const buf = Buffer.from(await dr.arrayBuffer())
    if (buf.length < 30000) continue
    for (const out of outs) {
      fs.writeFileSync(path.join(outDir, out), buf)
      console.log(`OK ${out} <- ${hit.title} (${buf.length})`)
    }
    return
  }
  throw new Error(`no good image for ${q}`)
}

const jobs = [
  ['jade suit OR 金缕玉衣 OR "burial suit"', ['relic-han-jade.jpg']],
  ['Ru ware OR 汝窑', ['relic-song-ru.jpg']],
  ['"Qingming" river festival painting OR 清明上河图', ['song-cover.jpg', 'relic-song-qingming.jpg', 'dress-song.jpg']]
]

for (const [q, outs] of jobs) {
  try {
    await sleep(2500)
    await searchSave(q, outs)
  } catch (e) {
    console.error('FAIL', q, e.message)
    await sleep(5000)
  }
}
