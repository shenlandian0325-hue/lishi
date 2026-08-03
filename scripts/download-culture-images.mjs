/**
 * 从 Wikimedia Commons 下载文化图鉴用公开图片到 public/images/
 * 仅使用可自由复用的 Commons 资源（示意科普用途）
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '../public/images')
fs.mkdirSync(outDir, { recursive: true })

const UA =
  'HuaxiaHistorySite/1.0 (educational static site; contact: local-dev)'

// Special:FilePath 会自动跳到正确原图/缩略图
const files = [
  // 封面
  ['qin-cover.jpg', 'Teracotta_army_pit_1_20090717-02.JPG', 960],
  ['han-cover.jpg', 'Gansu_Museum_2007_257.jpg', 960],
  ['tang-cover.jpg', 'Tang_dynasty_sancai_horse.jpg', 960],
  ['song-cover.jpg', 'Along_the_River_During_the_Qingming_Festival_(Qing_Court_Version).jpg', 960],
  ['yuan-cover.jpg', 'Yuan_blue_and_white_jar.jpg', 960],
  ['ming-cover.jpg', 'Forbidden_City_Beijing_Shenwumen.jpg', 960],
  ['qing-cover.jpg', 'The_Forbidden_City_-_View_from_Jingshan_Hill.jpg', 960],
  ['minguo-cover.jpg', 'Sun_Yat-sen_portrait.jpg', 800],

  // 文物
  ['relic-qin-army.jpg', 'Teracotta_army_pit_1_20090717-02.JPG', 800],
  ['relic-qin-chariot.jpg', 'Bronze_chariot_and_horses,_Qin_Shi_Huang_Mausoleum.jpg', 800],
  ['relic-han-horse.jpg', 'Gansu_Museum_2007_257.jpg', 800],
  ['relic-han-jade.jpg', 'Jade_burial_suit.jpg', 800],
  ['relic-tang-sancai.jpg', 'Tang_dynasty_sancai_horse.jpg', 800],
  ['relic-tang-scroll.jpg', 'Emperor_Taizong_receiving_the_Tibetan_envoy.jpg', 800],
  ['relic-song-qingming.jpg', 'Along_the_River_During_the_Qingming_Festival_(Qing_Court_Version).jpg', 800],
  ['relic-song-ru.jpg', 'Ru_ware_bowl_British_Museum.jpg', 800],
  ['relic-yuan-porcelain.jpg', 'Yuan_blue_and_white_jar.jpg', 800],
  ['relic-yuan-dadu.jpg', 'Beijing_Deshengmen_Arrow_Tower.jpg', 800],
  ['relic-ming-palace.jpg', 'Forbidden_City_Beijing_Shenwumen.jpg', 800],
  ['relic-ming-vase.jpg', 'Ming_vase_BM.jpg', 800],
  ['relic-qing-palace.jpg', 'The_Forbidden_City_-_View_from_Jingshan_Hill.jpg', 800],
  ['relic-qing-robe.jpg', "Qing_Dynasty_Emperor's_Court_Costume.jpg", 800],
  ['relic-minguo-suit.jpg', 'Sun_Yat-sen_in_Zhongshan_suit.jpg', 800],
  ['relic-minguo-gate.jpg', 'Tiananmen_Square_Gate_of_Heavenly_Peace.jpg', 800],

  // 官服示意（用代表性文物/服饰图）
  ['dress-qin.jpg', 'Teracotta_army_pit_1_20090717-02.JPG', 800],
  ['dress-han.jpg', 'Gansu_Museum_2007_257.jpg', 800],
  ['dress-tang.jpg', 'Tang_dynasty_sancai_horse.jpg', 800],
  ['dress-song.jpg', 'Along_the_River_During_the_Qingming_Festival_(Qing_Court_Version).jpg', 800],
  ['dress-yuan.jpg', 'Yuan_blue_and_white_jar.jpg', 800],
  ['dress-ming.jpg', 'Forbidden_City_Beijing_Shenwumen.jpg', 800],
  ['dress-qing.jpg', "Qing_Dynasty_Emperor's_Court_Costume.jpg", 800],
  ['dress-minguo.jpg', 'Sun_Yat-sen_in_Zhongshan_suit.jpg', 800]
]

function commonsUrl(filename, width) {
  const encoded = encodeURIComponent(filename)
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=${width}`
}

async function downloadOne(outName, commonsName, width) {
  const url = commonsUrl(commonsName, width)
  const outPath = path.join(outDir, outName)
  const res = await fetch(url, {
    headers: { 'User-Agent': UA, Accept: 'image/*,*/*' },
    redirect: 'follow'
  })
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${commonsName}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.length < 2000) throw new Error(`too small (${buf.length}) for ${commonsName}`)
  // 粗检：JPEG/PNG
  const isJpeg = buf[0] === 0xff && buf[1] === 0xd8
  const isPng = buf[0] === 0x89 && buf[1] === 0x50
  if (!isJpeg && !isPng) throw new Error(`not an image for ${commonsName}`)
  fs.writeFileSync(outPath, buf)
  return { outName, bytes: buf.length, type: isJpeg ? 'jpeg' : 'png' }
}

const ok = []
const fail = []
for (const [outName, commonsName, width] of files) {
  try {
    const r = await downloadOne(outName, commonsName, width)
    ok.push(r)
    console.log(`OK ${r.outName} (${r.bytes} bytes, ${r.type})`)
  } catch (e) {
    fail.push({ outName, commonsName, err: String(e.message || e) })
    console.error(`FAIL ${outName} <- ${commonsName}: ${e.message || e}`)
  }
}

console.log(JSON.stringify({ ok: ok.length, fail: fail.length, failed: fail }, null, 2))
if (ok.length === 0) process.exit(1)
