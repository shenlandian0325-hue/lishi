// ============================================================
// 文化图鉴扩展：配图、官服、科技详解、都城坐标、皇帝著名事件
// 配图来自 Wikimedia Commons 公开图片，已缓存到 public/images（科普示意）
// ============================================================

const asset = (name) => `${import.meta.env.BASE_URL}images/${name}?v=5`

export const cultureById = {
  qin: {
    cover: asset('qin-cover.jpg'),
    relics: [
      {
        name: '兵马俑',
        src: asset('relic-qin-army.jpg'),
        note: '秦始皇陵陪葬坑，天下第一军阵'
      },
      {
        name: '铜车马',
        src: asset('relic-qin-chariot.jpg'),
        note: '彩绘青铜车马，工艺空前'
      }
    ],
    dress: {
      name: '玄衣 · 冠冕等级',
      motto: '尚黑尚法，以服色定尊卑',
      desc:
        '秦承周制又尚黑：皇帝玄衣纁裳，百官以冠式与佩绶辨等。平民褐衣短褐，不得僭用锦绣。服饰是中央集权秩序的视觉符号。',
      ranks: [
        { rank: '皇帝', color: '#1a1a1a', cloth: '玄衣纁裳、通天冠', note: '尚黑，象征水德' },
        { rank: '卿大夫', color: '#3d3a32', cloth: '深衣、进贤冠', note: '以佩绶分等' },
        { rank: '吏卒', color: '#5c574c', cloth: '短褐、帻巾', note: '务实简素' },
        { rank: '平民', color: '#7a7366', cloth: '麻褐、草履', note: '禁服锦绣' }
      ],
      image: asset('dress-qin.jpg')
    },
    capitals: [
      {
        name: '咸阳',
        modern: '陕西省咸阳市东北',
        lng: 108.87,
        lat: 34.36,
        period: '前350—前207',
        note: '渭北宫殿群延绵数十里，是中国第一个大一统王朝的政治中心。'
      }
    ],
    techDetail: [
      { name: '郡县制', year: '前221', desc: '废分封、置郡县，中央任免官吏，奠定两千年行政底色。' },
      { name: '书同文', year: '前221', desc: '以小篆为标准文字，统一文书与法令传达。' },
      { name: '度量衡统一', year: '前221', desc: '权、量、尺全国一律，经济与工程得以规模化。' },
      { name: '驰道·直道', year: '前220前后', desc: '以咸阳为中心辐射全国，军政调度提速。' },
      { name: '灵渠', year: '前214', desc: '沟通湘漓二水，打通岭南粮道与水道。' },
      { name: '万里长城', year: '前215前后', desc: '连接战国长城，北御匈奴的巨型边防工程。' }
    ],
    famousEvents: [
      {
        emperor: '秦始皇',
        year: '前221',
        title: '灭六国、称始皇帝',
        desc: '完成统一，创立皇帝制度与郡县制，书同文、车同轨。'
      },
      {
        emperor: '秦始皇',
        year: '前213—前212',
        title: '焚书坑儒',
        desc: '禁以古非今，焚毁《诗》《书》；次年坑杀方士儒生，思想空前高压。'
      },
      {
        emperor: '秦始皇',
        year: '前210',
        title: '东巡驾崩·沙丘之变',
        desc: '遗诏未达，赵高、李斯矫诏立胡亥，秦政急转直下。'
      }
    ]
  },

  han: {
    cover: asset('han-cover.jpg'),
    relics: [
      {
        name: '马踏飞燕',
        src: asset('relic-han-horse.jpg'),
        note: '铜奔马，汉代青铜巅峰'
      },
      {
        name: '金缕玉衣',
        src: asset('relic-han-jade.jpg'),
        note: '诸侯王葬服，玉片金缕'
      }
    ],
    dress: {
      name: '冠冕 · 印绶定品',
      motto: '冠帽定身份，印绶辨官阶',
      desc:
        '汉服以深衣、袍服为主。文官进贤冠，武官武冠；绶带颜色与印钮材质标示二千石至百石等级。汉武帝后儒服渐兴，衣冠成为礼教象征。',
      ranks: [
        { rank: '皇帝', color: '#8b1e1e', cloth: '玄端、通天冠', note: '尚赤，火德' },
        { rank: '公卿', color: '#b03a2e', cloth: '襜褕、进贤冠', note: '金印紫绶' },
        { rank: '郡守', color: '#c45c4a', cloth: '袍服、印绶', note: '银印青绶' },
        { rank: '士民', color: '#d48a7a', cloth: '短衣、帻', note: '平民常服' }
      ],
      image: asset('dress-han.jpg')
    },
    capitals: [
      {
        name: '长安',
        modern: '陕西省西安市西北',
        lng: 108.88,
        lat: 34.31,
        period: '西汉 前202—8',
        note: '「天下之中」，人口逾六十万，丝绸之路起点。'
      },
      {
        name: '洛阳',
        modern: '河南省洛阳市',
        lng: 112.45,
        lat: 34.62,
        period: '东汉 25—220',
        note: '光武帝定都，东汉政治与经学中心。'
      }
    ],
    techDetail: [
      { name: '造纸术', year: '105 前后', desc: '蔡伦改进造纸，书写载体平民化，知识传播提速。' },
      { name: '地动仪', year: '132', desc: '张衡候风地动仪，可测远方地震方向（构造存争议）。' },
      { name: '丝绸之路', year: '前138起', desc: '张骞凿空西域，欧亚商路贯通。' },
      { name: '太初历', year: '前104', desc: '以正月为岁首，历法体系更精密。' },
      { name: '盐铁官营', year: '前117起', desc: '国家垄断盐铁，支撑对匈战争财政。' },
      { name: '浑天仪', year: '117 前后', desc: '张衡水运浑象，天文观测仪器化。' }
    ],
    famousEvents: [
      {
        emperor: '汉高祖刘邦',
        year: '前202',
        title: '垓下定鼎',
        desc: '灭楚称帝，约法三章收拢民心，布衣天子开汉四百年。'
      },
      {
        emperor: '汉武帝刘彻',
        year: '前134—前87',
        title: '独尊儒术·北击匈奴',
        desc: '推恩削藩、开通西域、盐铁官营；晚年轮台罪己，与民休息。'
      },
      {
        emperor: '汉光武帝刘秀',
        year: '25—57',
        title: '光武中兴',
        desc: '重建汉室，释奴减赋，东汉再兴近二百年。'
      }
    ]
  },

  tang: {
    cover: asset('tang-cover.jpg'),
    relics: [
      {
        name: '唐三彩',
        src: asset('relic-tang-sancai.jpg'),
        note: '三彩釉陶，盛唐气象'
      },
      {
        name: '步辇图（摹）',
        src: asset('relic-tang-scroll.jpg'),
        note: '阎立本绘太宗接见吐蕃使'
      }
    ],
    dress: {
      name: '品色服 · 幞头常服',
      motto: '紫绯绿青，一看便知几品',
      desc:
        '唐制以服色定品：三品以上紫、五品以上绯、六七品绿、八九品青。男子常服幞头袍衫，女子可着胡服、女着男装。长安街头胡汉杂糅，服饰最开放。',
      ranks: [
        { rank: '皇帝', color: '#c9a227', cloth: '衮冕、黄袍', note: '黄为至尊色' },
        { rank: '三品以上', color: '#7b3fa0', cloth: '紫袍、金带', note: '品色最高' },
        { rank: '五品以上', color: '#c0392b', cloth: '绯袍、银带', note: '中高级官员' },
        { rank: '六—九品', color: '#2e7d4f', cloth: '绿袍 / 青袍', note: '基层官僚' }
      ],
      image: asset('dress-tang.jpg')
    },
    capitals: [
      {
        name: '长安',
        modern: '陕西省西安市',
        lng: 108.94,
        lat: 34.26,
        period: '618—904 为主',
        note: '人口百万，万国来朝；里坊棋盘，东西两市。'
      },
      {
        name: '洛阳',
        modern: '河南省洛阳市',
        lng: 112.45,
        lat: 34.62,
        period: '武周·东都',
        note: '武则天长期驻跸，称神都。'
      }
    ],
    techDetail: [
      { name: '科举完善', year: '618起', desc: '进士科渐成主干，寒门亦可凭才入仕。' },
      { name: '三省六部', year: '唐初定制', desc: '中书、门下、尚书分工决策与执行。' },
      { name: '曲辕犁', year: '江东兴起', desc: '耕作更灵活，南方农业生产力跃升。' },
      { name: '雕版印刷', year: '中晚唐', desc: '佛经、历书普及，知识复制成本大降。' },
      { name: '火药初现', year: '唐末', desc: '炼丹偶得硝硫配方，后世火器之源。' },
      { name: '航海与驿传', year: '盛唐', desc: '海上丝路与陆上驿站并进，物流空前。' }
    ],
    famousEvents: [
      {
        emperor: '唐太宗李世民',
        year: '626—649',
        title: '玄武门·贞观之治',
        desc: '夺嫡登基后虚心纳谏，四夷宾服，获「天可汗」尊号。'
      },
      {
        emperor: '武则天',
        year: '690—705',
        title: '称帝建周',
        desc: '唯一女帝，开殿试、用酷吏，亦为开元盛世奠基。'
      },
      {
        emperor: '唐玄宗李隆基',
        year: '713—741 / 755',
        title: '开元盛世·安史之乱',
        desc: '前期励精图治，晚年怠政，安史之乱终结盛唐。'
      }
    ]
  },

  song: {
    cover: asset('song-cover.jpg'),
    relics: [
      {
        name: '清明上河图（清院本）',
        src: asset('relic-song-qingming.jpg'),
        note: '市井繁华的视觉百科'
      },
      {
        name: '汝窑天青',
        src: asset('relic-song-ru.jpg'),
        note: '雨过天青云破处'
      }
    ],
    dress: {
      name: '襴衫 · 褙子 · 东坡巾',
      motto: '文治王朝，衣冠尚简尚雅',
      desc:
        '宋人服制趋于收敛：男子襴衫、幞头，文士东坡巾；女子褙子、裙裳。理学影响下少露肌肤，却以质地与剪裁见雅。官服仍以服色与鱼袋分品。',
      ranks: [
        { rank: '皇帝', color: '#1a6b66', cloth: '通天冠、绛纱袍', note: '典礼大服' },
        { rank: '高官', color: '#2f7d78', cloth: '紫袍、金鱼袋', note: '文官为主' },
        { rank: '文士', color: '#4faaa3', cloth: '襴衫、东坡巾', note: '士大夫标配' },
        { rank: '市井', color: '#7eb8b3', cloth: '短褐、褙子', note: '夜市常服' }
      ],
      image: asset('dress-song.jpg')
    },
    capitals: [
      {
        name: '东京开封',
        modern: '河南省开封市',
        lng: 114.35,
        lat: 34.79,
        period: '北宋 960—1127',
        note: '当时世界最大都市之一，夜市通宵、坊市合一。'
      },
      {
        name: '临安',
        modern: '浙江省杭州市',
        lng: 120.15,
        lat: 30.28,
        period: '南宋 1127—1279',
        note: '行在所在，「暖风熏得游人醉」。'
      }
    ],
    techDetail: [
      { name: '活字印刷', year: '1040s', desc: '毕昇胶泥活字，印刷效率革命。' },
      { name: '指南针航海', year: '北宋', desc: '磁针用于海舶，远洋导航成为可能。' },
      { name: '火药武器', year: '两宋', desc: '突火枪、火炮进入战场，冷兵器时代松动。' },
      { name: '交子', year: '北宋初', desc: '世界最早纸币，金融信用制度萌芽。' },
      { name: '坊市合一', year: '北宋', desc: '打破宵禁与坊墙，城市商业形态现代化。' },
      { name: '水运仪象台', year: '1092', desc: '苏颂天文钟，机械与历法巅峰。' }
    ],
    famousEvents: [
      {
        emperor: '宋太祖赵匡胤',
        year: '960',
        title: '陈桥兵变·杯酒释兵权',
        desc: '黄袍加身建宋，以文制武，奠定重文国策。'
      },
      {
        emperor: '宋仁宗赵祯',
        year: '1022—1063',
        title: '仁宗盛治',
        desc: '相对清明宽仁，范仲淹、包拯、欧阳修同朝，文治高峰。'
      },
      {
        emperor: '宋高宗赵构',
        year: '1127—1162',
        title: '南渡定都·绍兴和议',
        desc: '北宋灭亡后重建南宋，对金议和，岳飞冤死风波亭。'
      }
    ]
  },

  yuan: {
    cover: asset('yuan-cover.jpg'),
    relics: [
      {
        name: '元青花',
        src: asset('relic-yuan-porcelain.jpg'),
        note: '中外交融的青花巅峰'
      },
      {
        name: '大都城垣遗迹意象',
        src: asset('relic-yuan-dadu.jpg'),
        note: '大都奠定今日北京格局'
      }
    ],
    dress: {
      name: '质孙服 · 顾姑冠',
      motto: '蒙古风尚与中原冠服并存',
      desc:
        '宫廷盛会着「质孙」（一色服），贵贱以质料分。男子辫线袄、笠帽；贵族女子高耸顾姑冠。汉人仍着汉服，但四等人制下服制亦隐含身份政治。',
      ranks: [
        { rank: '皇帝', color: '#2a3d6b', cloth: '质孙、宝冠', note: '大朝会一色服' },
        { rank: '蒙古贵族', color: '#3d5a99', cloth: '辫线袄、笠帽', note: '本族装束' },
        { rank: '色目官员', color: '#5a7ab8', cloth: '胡汉混搭', note: '商译医历多见' },
        { rank: '汉人南人', color: '#8aa0c9', cloth: '袍服、褐衣', note: '地位受限' }
      ],
      image: asset('dress-yuan.jpg')
    },
    capitals: [
      {
        name: '大都',
        modern: '北京市',
        lng: 116.39,
        lat: 39.91,
        period: '1272—1368',
        note: '马可·波罗笔下的汗八里，元明清北京城奠基。'
      },
      {
        name: '上都',
        modern: '内蒙古正蓝旗',
        lng: 116.18,
        lat: 42.36,
        period: '夏都',
        note: '忽必烈龙兴之地，每年巡幸避暑。'
      }
    ],
    techDetail: [
      { name: '行省制度', year: '1270s', desc: '行中书省统辖地方，「省」制沿用至今。' },
      { name: '中统钞', year: '1260起', desc: '全国性纸币体系，商业网络横贯欧亚。' },
      { name: '驿站制度', year: '全境', desc: '铺马札子通行，情报与物流空前高效。' },
      { name: '火铳', year: '元末', desc: '金属管形火器成熟，火器时代临近。' },
      { name: '大运河贯通', year: '元世祖', desc: '南北漕运直达大都，经济命脉北移。' },
      { name: '回回司天台', year: '元初', desc: '吸收伊斯兰天文学，历算交流频繁。' }
    ],
    famousEvents: [
      {
        emperor: '元世祖忽必烈',
        year: '1271',
        title: '定国号「元」·定都大都',
        desc: '取《易》「大哉乾元」，建汉式王朝，行省立制。'
      },
      {
        emperor: '元世祖忽必烈',
        year: '1279',
        title: '灭南宋·一统',
        desc: '崖山海战结束，元朝完成对全中国的统治。'
      },
      {
        emperor: '元顺帝妥懽帖睦尔',
        year: '1351—1368',
        title: '红巾起义·北逃',
        desc: '元末大乱，明军入大都，元朝中原统治终结。'
      }
    ]
  },

  ming: {
    cover: asset('ming-cover.jpg'),
    relics: [
      {
        name: '紫禁城',
        src: asset('relic-ming-palace.jpg'),
        note: '永乐营造，世界最大木构宫殿群'
      },
      {
        name: '明青花',
        src: asset('relic-ming-vase.jpg'),
        note: '永乐宣德青花典范'
      }
    ],
    dress: {
      name: '乌纱帽 · 补服',
      motto: '文禽武兽，补子一看便知品级',
      desc:
        '明恢复唐制冠服：乌纱帽、圆领袍。文官补子绣飞禽，武官绣走兽，品级一目了然。士人道袍，市井短褐。服饰等级森严，僭越可罪。',
      ranks: [
        { rank: '皇帝', color: '#9b1b1b', cloth: '衮冕、龙袍', note: '十二章纹' },
        { rank: '文官', color: '#c0392b', cloth: '乌纱、禽补', note: '一品鹤、九品练雀' },
        { rank: '武官', color: '#e2604e', cloth: '乌纱、兽补', note: '一品狮、九品海马' },
        { rank: '士民', color: '#d48a7a', cloth: '道袍、短褐', note: '禁僭用补服' }
      ],
      image: asset('dress-ming.jpg')
    },
    capitals: [
      {
        name: '应天府（南京）',
        modern: '江苏省南京市',
        lng: 118.78,
        lat: 32.06,
        period: '1368—1421',
        note: '明太祖定都，江南财赋与龙兴之地。'
      },
      {
        name: '京师（北京）',
        modern: '北京市',
        lng: 116.39,
        lat: 39.91,
        period: '1421—1644',
        note: '永乐迁都，「天子守国门」。'
      }
    ],
    techDetail: [
      { name: '郑和宝船', year: '1405—1433', desc: '七下西洋，最远达非洲东岸，航海工程巅峰。' },
      { name: '紫禁城', year: '1406—1420', desc: '十万工匠营造，木构宫殿体系集大成。' },
      { name: '永乐大典', year: '1408', desc: '空前类书，百科式知识整理。' },
      { name: '神机营', year: '永乐', desc: '火器部队建制化，火铳火炮列装。' },
      { name: '新大陆作物', year: '明后期', desc: '玉米、番薯、辣椒传入，改变饮食与人口。' },
      { name: '《天工开物》', year: '1637', desc: '宋应星总结农业手工业技术百科。' }
    ],
    famousEvents: [
      {
        emperor: '明太祖朱元璋',
        year: '1368—1398',
        title: '开国·废丞相·胡蓝之狱',
        desc: '布衣天子重建华夏衣冠，高度集权，晚年大杀功臣。'
      },
      {
        emperor: '明成祖朱棣',
        year: '1402—1424',
        title: '靖难·迁都·下西洋',
        desc: '夺位后迁都北京，派郑和远航，编《永乐大典》。'
      },
      {
        emperor: '明宣宗朱瞻基',
        year: '1425—1435',
        title: '仁宣之治',
        desc: '与民休息，吏治相对清明，明初盛世余晖。'
      }
    ]
  },

  qing: {
    cover: asset('qing-cover.jpg'),
    relics: [
      {
        name: '紫禁城（清沿用）',
        src: asset('relic-qing-palace.jpg'),
        note: '康乾盛世的政治舞台'
      },
      {
        name: '清宫廷龙袍意象',
        src: asset('relic-qing-robe.jpg'),
        note: '龙袍、朝珠、花翎'
      }
    ],
    dress: {
      name: '顶戴花翎 · 补服 · 旗装',
      motto: '剃发易服后，满汉衣冠并存三百年',
      desc:
        '清强制剃发易服：男子辫发、马蹄袖袍褂。官服以顶珠、花翎、补子定品；黄马褂为殊荣。女子旗装、旗头，民国后演变为旗袍。',
      ranks: [
        { rank: '皇帝', color: '#b8860b', cloth: '明黄色龙袍', note: '明黄为御用' },
        { rank: '一—三品', color: '#c9a227', cloth: '红/蓝宝石顶', note: '双眼/三眼花翎' },
        { rank: '四—七品', color: '#d4ab38', cloth: '青金石/水晶顶', note: '单眼花翎' },
        { rank: '士民', color: '#e0c56e', cloth: '长袍马褂', note: '辫发为顺民标志' }
      ],
      image: asset('dress-qing.jpg')
    },
    capitals: [
      {
        name: '北京',
        modern: '北京市',
        lng: 116.39,
        lat: 39.91,
        period: '1644—1912',
        note: '沿用明紫禁城，康乾时期全国政治中枢。'
      },
      {
        name: '盛京',
        modern: '辽宁省沈阳市',
        lng: 123.43,
        lat: 41.8,
        period: '入关前陪都',
        note: '清入关前都城，留都地位长期保留。'
      }
    ],
    techDetail: [
      { name: '军机处', year: '1729 前后', desc: '决策直达皇帝，君主集权制度巅峰。' },
      { name: '四库全书', year: '1773—1782', desc: '空前文献整理，亦伴随寓禁于征。' },
      { name: '西法历算', year: '康乾', desc: '钦天监吸收耶稣会士天文数学。' },
      { name: '地图测绘', year: '康熙', desc: '《皇舆全览图》用三角测量，科学制图。' },
      { name: '洋务工业', year: '1860s起', desc: '江南制造局等近代军工民用工业萌芽。' },
      { name: '铁路电报', year: '晚清', desc: '新式交通通讯改变国家治理节奏。' }
    ],
    famousEvents: [
      {
        emperor: '康熙帝玄烨',
        year: '1661—1722',
        title: '擒鳌拜·平三藩·收台湾',
        desc: '亲政后稳固皇权，统一台湾，三征噶尔丹，开创康乾盛世。'
      },
      {
        emperor: '雍正帝胤禛',
        year: '1722—1735',
        title: '设军机处·摊丁入亩',
        desc: '高效集权与税制改革，吏治严苛，承上启下。'
      },
      {
        emperor: '乾隆帝弘历',
        year: '1735—1796',
        title: '十全武功·四库全书',
        desc: '疆域与文化工程达峰，晚年吏治松弛埋下危机。'
      }
    ]
  },

  minguo: {
    cover: asset('minguo-cover.jpg'),
    relics: [
      {
        name: '中山装',
        src: asset('relic-minguo-suit.jpg'),
        note: '新时代的国家形象服装'
      },
      {
        name: '天安门（近代）',
        src: asset('relic-minguo-gate.jpg'),
        note: '从帝制到共和的历史舞台'
      }
    ],
    dress: {
      name: '中山装 · 旗袍 · 西装长衫',
      motto: '剪辫易服，衣冠进入共和时代',
      desc:
        '民国剪辫后，中山装成为革命与公务象征；旗袍定型为城市女性时尚；西装与长衫在城市并存。服饰不再严格对应官品，而更多表达身份、职业与思潮。',
      ranks: [
        { rank: '政要', color: '#3a4558', cloth: '中山装、西装', note: '共和礼仪' },
        { rank: '学者', color: '#4a5a7a', cloth: '长衫、西装', note: '新旧并存' },
        { rank: '都市女性', color: '#6b7a99', cloth: '旗袍、连衣裙', note: '海派风尚' },
        { rank: '学生工人', color: '#8a96ad', cloth: '学生装、工装', note: '新式群体' }
      ],
      image: asset('dress-minguo.jpg')
    },
    capitals: [
      {
        name: '南京',
        modern: '江苏省南京市',
        lng: 118.78,
        lat: 32.06,
        period: '1912 临时 / 1927 定都',
        note: '中华民国首都，近代国家象征。'
      },
      {
        name: '北京（北平）',
        modern: '北京市',
        lng: 116.39,
        lat: 39.91,
        period: '北洋政府时期',
        note: '民初政治中心，后改称北平。'
      },
      {
        name: '重庆',
        modern: '重庆市',
        lng: 106.55,
        lat: 29.56,
        period: '1937—1946 战时陪都',
        note: '抗战时期国民政府驻地。'
      }
    ],
    techDetail: [
      { name: '白话文运动', year: '1910s', desc: '书面语贴近口语，知识普及门槛骤降。' },
      { name: '现代工业金融', year: '民初—抗战前', desc: '纺织、银行、铁路在通商口岸扩张。' },
      { name: '电讯交通', year: '民国', desc: '电灯电话火车进入日常，时空感受现代化。' },
      { name: '马克思主义传播', year: '五四后', desc: '新思潮与建党，重塑中国道路选择。' },
      { name: '抗战科技动员', year: '1937—1945', desc: '内迁工厂、军工与战时教育体系。' },
      { name: '公共卫生萌芽', year: '民国', desc: '现代医院、防疫与都市卫生观念兴起。' }
    ],
    famousEvents: [
      {
        emperor: '孙中山',
        year: '1912',
        title: '就任临时大总统',
        desc: '共和初立，亚洲第一个共和国诞生，帝制时代落幕。'
      },
      {
        emperor: '时代群像',
        year: '1919',
        title: '五四运动',
        desc: '外交失败引爆爱国浪潮，新民主主义革命由此开端。'
      },
      {
        emperor: '中国共产党',
        year: '1921—1949',
        title: '建党·抗战·建国',
        desc: '经廿八年奋斗，1949 年中华人民共和国成立。'
      }
    ]
  }
}

export function getCulture(dynastyId) {
  return cultureById[dynastyId] || null
}

export default cultureById
