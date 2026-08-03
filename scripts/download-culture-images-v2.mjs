/**
 * 使用已确认存在的 Commons 文件名下载
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '../public/images')
const UA = 'HuaxiaHistorySite/1.0 (educational static site; local-dev)'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// File: 标题（不含 File: 前缀）
const map = [
  ['tang-cover.jpg', 'Tang Sancai Horse 1.jpg'],
  ['relic-tang-sancai.jpg', 'Tang Sancai Horse 1.jpg'],
  ['dress-tang.jpg', 'Tang Sancai Horse 1.jpg'],

  ['qing-cover.jpg', 'The Forbidden City - View from Coal Hill.jpg'],
  ['relic-qing-palace.jpg', 'The Forbidden City - View from Coal Hill.jpg'],
  ['ming-cover.jpg', 'Sunset of the Forbidden City 2006.JPG'],
  ['relic-ming-palace.jpg', 'Sunset of the Forbidden City 2006.JPG'],
  ['dress-ming.jpg', 'Sunset of the Forbidden City 2006.JPG'],

  ['song-cover.jpg', 'Along the River During the Qingming Festival (Qing Court Version).jpg'],
  ['relic-song-qingming.jpg', 'Along the River During the Qingming Festival (Qing Court Version).jpg'],
  ['dress-song.jpg', 'Along the River During the Qingming Festival (Qing Court Version).jpg'],

  ['minguo-cover.jpg', 'Sun Yat-sen 2.jpg'],
  ['relic-minguo-suit.jpg', 'Sun Yat-sen.jpg'],
  ['dress-minguo.jpg', 'Sun Yat-sen.jpg'],

  ['relic-han-jade.jpg', 'Jade burial suit of Liu Xiu.jpg'],
  ['relic-qin-chariot.jpg', 'Bronze chariot, Terracotta Army.jpg'],
  ['relic-tang-scroll.jpg', 'Bunian Tu.jpg'],
  ['relic-song-ru.jpg', 'Ru Ware Bowl BM.jpg'],
  ['yuan-cover.jpg', 'Blue and white porcelain jar with dragon design, Yuan dynasty.jpg'],
  ['relic-yuan-porcelain.jpg', 'Blue and white porcelain jar with dragon design, Yuan dynasty.jpg'],
  ['dress-yuan.jpg', 'Blue and white porcelain jar with dragon design, Yuan dynasty.jpg'],
  ['relic-yuan-dadu.jpg', 'Deshengmen arrow tower.jpg'],
  ['relic-ming-vase.jpg', 'Ming Dynasty blue and white porcelain.jpg'],
  ['relic-qing-robe.jpg', 'Qing Dynasty Imperial Court Robe.jpg'],
  ['dress-qing.jpg', 'Qing Dynasty Imperial Court Robe.jpg'],
  ['relic-minguo-gate.jpg', 'Tiananmen Square.jpg']
]

async function resolveUrl(filename) {
  // 先查 imageinfo 拿 thumburl
  const api =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query',
      format: 'json',
      titles: `File:${filename}`,
      prop: 'imageinfo',
      iiprop: 'url|mime|size',
      iiurlwidth: '960'
    })
  const res = await fetch(api, { headers: { 'User-Agent': UA } })
  if (!res.ok) throw new Error(`api ${res.status}`)
  const data = await res.json()
  const page = Object.values(data.query?.pages || {})[0]
  if (!page || page.missing != null || !page.imageinfo?.[0]) {
    throw new Error(`missing ${filename}`)
  }
  const info = page.imageinfo[0]
  return info.thumburl || info.url
}

async function download(outName, commonsName) {
  const url = await resolveUrl(commonsName)
  await sleep(400)
  const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow' })
  if (!res.ok) throw new Error(`dl ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.length < 4000) throw new Error(`small ${buf.length}`)
  fs.writeFileSync(path.join(outDir, outName), buf)
  return { outName, bytes: buf.length, commonsName }
}

const ok = []
const fail = []
for (const [outName, commonsName] of map) {
  try {
    const r = await download(outName, commonsName)
    ok.push(r)
    console.log(`OK ${outName} (${r.bytes}) <- ${commonsName}`)
  } catch (e) {
    fail.push({ outName, commonsName, err: String(e.message || e) })
    console.error(`FAIL ${outName}: ${e.message || e}`)
  }
  await sleep(500)
}
console.log(JSON.stringify({ ok: ok.length, fail }, null, 2))
