import { useState } from 'react'
import dynasties from '../data/dynasties'
import persons from '../data/persons'

const TABS = [
  { key: 'guide', label: '🧭 生存指南' },
  { key: 'person', label: '🎭 人物问答' },
  { key: 'cross', label: '⚖️ 历史岔路口' }
]

const CROSSROADS = [
  {
    q: '公元前221年，咸阳宫。博士淳于越建议恢复分封制，李斯力主郡县。你站在哪边？',
    options: [
      { key: 'A', text: '恢复分封：周朝分封不是传了八百年吗？' },
      { key: 'B', text: '支持郡县：天下一统，权力必须收归中央。' }
    ],
    answer: 'B',
    result:
      '李斯说服秦始皇全面推行郡县制，中央集权的帝国体制就此奠定。此后两千年，分封屡被反复试探（西汉初、西晋、明初），却再未成为主流——郡县制的胜利，是"大一统"的制度基石。'
  },
  {
    q: '公元前127年，长安。主父偃献"推恩令"：诸侯王须把封地分给所有子弟。你是手握兵权的诸侯王，怎么办？',
    options: [
      { key: 'A', text: '联合诸侯抗命：凭什么动我的封地？' },
      { key: 'B', text: '顺水推舟：子弟分地，正好堵住他们的嘴。' }
    ],
    answer: 'B',
    result:
      '推恩令是"阳谋"：不抗命则封地越分越小，抗命则正中朝廷下怀。抗命的淮南王刘安起兵即败、自杀身亡。汉武帝兵不血刃完成削藩，中央集权空前强化。'
  },
  {
    q: '626年，玄武门之变尘埃落定，李世民即位。有人建议杀掉"敌人"魏徵以绝后患，你如何看？',
    options: [
      { key: 'A', text: '杀一儆百：新君立威，容不得前朝忠臣的傲骨。' },
      { key: 'B', text: '重用直臣：敢说真话的人，正是治国的镜子。' }
    ],
    answer: 'B',
    result:
      '李世民拜魏徵为谏议大夫，虚怀纳谏二十余年，魏徵直谏二百余次而不怒。魏徵病逝后，太宗叹道："以铜为镜，可以正衣冠；以人为镜，可以明得失。"贞观之治，正是从这份容人之量开始的。'
  },
  {
    q: '1069年，开封。王安石推行青苗法：官府低息贷款给农民，助春耕、防高利贷。你是个普通农户，怎么选？',
    options: [
      { key: 'A', text: '支持变法：低息贷款，好歹能活过春天。' },
      { key: 'B', text: '反对变法：官府办事，从来是好心办坏事。' }
    ],
    answer: 'A',
    result:
      '历史给出了残酷的答案：青苗法初衷是"助农"，执行中却强制摊派、官员层层加码，反成农民新负担。王安石罢相后新法尽废。改革的教训千百年来重复：好制度+坏执行=坏结果。'
  },
  {
    q: '1840年，鸦片战争爆发。面对英军坚船利炮，你主张中国何去何从？',
    options: [
      { key: 'A', text: '闭关锁国：天朝物产丰盈，不与夷狄通商。' },
      { key: 'B', text: '开眼看世界：师夷长技，以夷制夷。' }
    ],
    answer: 'B',
    result:
      '林则徐"苟利国家生死以，岂因祸福避趋之"，组织编译《四洲志》睁眼看世界。但清廷战败后依然拒绝改革，直到二十多年后洋务运动才姗姗来迟。落后就要挨打的学费，中国交得过于昂贵。'
  },
  {
    q: '1937年7月7日，卢沟桥事变，全面抗战爆发。你是一个二十岁的青年学生，何去何从？',
    options: [
      { key: 'A', text: '投笔从戎：国家兴亡，匹夫有责。' },
      { key: 'B', text: '远走大后方：留得青山在，等战争结束。' }
    ],
    answer: 'A',
    result:
      '"地不分南北，人不分老幼，皆有守土抗战之责。"数百万青年投笔从戎，千万军民血洒疆场。八年浴血，中国以3500万伤亡的巨大代价换来抗战胜利，成为联合国安理会常任理事国——民族尊严，从来不是等来的。'
  }
]

const GUIDE_SECTIONS = [
  { key: 'food', title: '🍜 吃什么' },
  { key: 'clothing', title: '👘 穿什么' },
  { key: 'etiquette', title: '🤝 怎么行礼' },
  { key: 'taboo', title: '⚠️ 千万别踩的雷' },
  { key: 'survival', title: '🛡 保命守则' }
]

export default function TravelView() {
  const [tab, setTab] = useState('guide')
  const [guideDynasty, setGuideDynasty] = useState('qin')
  const [openPerson, setOpenPerson] = useState(null)
  const [crossIndex, setCrossIndex] = useState(0)
  const [picked, setPicked] = useState(null)

  const guide = dynasties.find((d) => d.id === guideDynasty)
  const cross = CROSSROADS[crossIndex]

  const nextCross = () => {
    setPicked(null)
    setCrossIndex((i) => (i + 1) % CROSSROADS.length)
  }

  return (
    <>
      <div className="section__head">
        <h2 className="section__title">穿越指南</h2>
        <p className="section__sub">
          假如一觉醒来身在古代，这份指南能帮你活过第一集。
        </p>
      </div>

      <div className="tabs">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={`tab-btn ${tab === t.key ? 'active' : ''}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'guide' && (
        <>
          <div className="guide-select">
            {dynasties.map((d) => (
              <button
                key={d.id}
                className={`guide-select__btn ${d.id === guideDynasty ? 'active' : ''}`}
                style={{ '--color': d.color }}
                onClick={() => setGuideDynasty(d.id)}
              >
                {d.name}
              </button>
            ))}
          </div>

          <div className="guide-card">
            <h3 style={{ marginBottom: 4 }}>{guide.fullName} · 穿越生存手册</h3>
            <p style={{ fontSize: 13, color: '#a8a193', marginBottom: 18 }}>
              主题色：{guide.themeName}（{guide.color}）· 都城：{guide.capital}
            </p>
            {GUIDE_SECTIONS.map((sec) => (
              <div key={sec.key} className="guide-section">
                <div className="guide-section__title">{sec.title}</div>
                <ul className="guide-list">
                  {guide.travel[sec.key].map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'person' && (
        <div className="person-grid">
          {persons.map((p) => {
            const open = openPerson === p.id
            return (
              <div
                key={p.id}
                className="person-card"
                onClick={() => setOpenPerson(open ? null : p.id)}
              >
                <div className="person-card__name">{p.name}</div>
                <div className="person-card__life">
                  {p.life} · {p.dynasty} · {p.title}
                </div>
                {p.intro && <p className="person-card__intro">{p.intro}</p>}
                <div className="person-card__tags">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                {open ? (
                  <div className="qa-block">
                    {p.bio && (
                      <div className="qa-item">
                        <div className="qa-item__q">生平简介</div>
                        <div className="qa-item__a">{p.bio}</div>
                      </div>
                    )}
                    {p.qa.map((qa, i) => (
                      <div key={i} className="qa-item">
                        <div className="qa-item__q">{qa.q}</div>
                        <div className="qa-item__a">{qa.a}</div>
                      </div>
                    ))}
                    <div className="qa-item">
                      <div className="qa-item__q">🛡 穿越守则</div>
                      <div className="qa-item__a">{p.rule}</div>
                    </div>
                  </div>
                ) : (
                  <div style={{ fontSize: 12, color: '#7a7468' }}>点击展开生平与问答</div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {tab === 'cross' && (
        <div className="crossroad">
          <p style={{ textAlign: 'center', fontSize: 13, color: '#7a7468', letterSpacing: '0.2em' }}>
            第 {crossIndex + 1} / {CROSSROADS.length} 个路口
          </p>
          <h3 className="crossroad__q">{cross.q}</h3>
          <div className="crossroad__opts">
            {cross.options.map((opt) => {
              let cls = 'choice-btn'
              if (picked) {
                if (opt.key === cross.answer) cls += ' correct'
                else if (opt.key === picked) cls += ' wrong'
              }
              return (
                <button
                  key={opt.key}
                  className={cls}
                  disabled={!!picked}
                  onClick={() => setPicked(opt.key)}
                >
                  <span className="choice-mark">{opt.key}.</span>
                  {opt.text}
                </button>
              )
            })}
          </div>
          {picked && (
            <div className="reveal">
              <h4>{picked === cross.answer ? '✓ 你选对了' : '✗ 历史另有走向'}</h4>
              <p>{cross.result}</p>
            </div>
          )}
          <div className="crossroad__nav">
            <span />
            <button className="btn btn--primary" onClick={nextCross}>
              {picked ? '下一个路口 →' : '先看看历史结局'}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
