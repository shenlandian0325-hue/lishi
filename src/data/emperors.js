// ============================================================
// 历代皇帝名录：秦始皇 → 宣统退位（帝制终结）
// 口径：以本站八朝主线为主，完整列出各朝皇帝；
//       三国两晋南北朝、五代十国等分裂时期以过渡说明衔接。
//       在位年为约数，事件为课本主流说法。
// ============================================================

export const emperorEras = [
  {
    id: 'qin',
    name: '秦',
    fullName: '秦朝',
    color: '#a29a8a',
    span: '前221 — 前207',
    emperors: [
      {
        name: '嬴政',
        title: '秦始皇',
        start: -221,
        end: -210,
        events: [
          '灭六国，称始皇帝，确立皇帝制度与郡县制',
          '书同文、车同轨、统一度量衡与货币',
          '筑长城、修驰道、开灵渠；晚年焚书坑儒'
        ]
      },
      {
        name: '胡亥',
        title: '秦二世',
        start: -210,
        end: -207,
        events: [
          '沙丘之变矫诏即位，赵高专权',
          '陈胜吴广起义爆发，天下大乱',
          '被赵高逼迫自杀，秦政崩坏'
        ]
      },
      {
        name: '子婴',
        title: '秦王子婴',
        start: -207,
        end: -207,
        events: [
          '杀赵高，向刘邦投降',
          '秦朝灭亡，历时仅约十五年'
        ]
      }
    ]
  },

  {
    id: 'gap-chu-han',
    gap: true,
    name: '楚汉相争',
    fullName: '过渡 · 楚汉相争',
    color: '#7a7468',
    span: '前207 — 前202',
    note: '秦亡后项羽、刘邦争天下。前202年垓下之战，刘邦胜，建立汉朝。'
  },

  {
    id: 'han-west',
    name: '西汉',
    fullName: '汉朝 · 西汉',
    color: '#d96a54',
    span: '前202 — 8',
    emperors: [
      {
        name: '刘邦',
        title: '汉高祖',
        start: -202,
        end: -195,
        events: [
          '约法三章，灭楚称帝，定都长安',
          '剪除异姓王，巩固刘氏天下',
          '白登之围后对匈奴和亲'
        ]
      },
      {
        name: '刘盈',
        title: '汉惠帝',
        start: -195,
        end: -188,
        events: [
          '吕后实际掌权，萧规曹随休养生息',
          '惠帝早逝，此后少帝短暂在位'
        ]
      },
      {
        name: '刘恒',
        title: '汉文帝',
        start: -180,
        end: -157,
        events: [
          '轻徭薄赋，与民休息，开启文景之治',
          '废除肉刑，崇尚节俭'
        ]
      },
      {
        name: '刘启',
        title: '汉景帝',
        start: -157,
        end: -141,
        events: [
          '平定七国之乱，加强中央集权',
          '延续休养生息，文景之治达于顶峰'
        ]
      },
      {
        name: '刘彻',
        title: '汉武帝',
        start: -141,
        end: -87,
        events: [
          '罢黜百家、独尊儒术；推恩令削藩',
          '北击匈奴，遣张骞凿空西域，开通丝绸之路',
          '盐铁官营；晚年下《轮台罪己诏》'
        ]
      },
      {
        name: '刘弗陵',
        title: '汉昭帝',
        start: -87,
        end: -74,
        events: [
          '霍光辅政，与民休息',
          '盐铁会议讨论国策走向'
        ]
      },
      {
        name: '刘询',
        title: '汉宣帝',
        start: -74,
        end: -49,
        events: [
          '中兴之治，吏治清明',
          '设置西域都护，巩固西域管辖'
        ]
      },
      {
        name: '刘奭',
        title: '汉元帝',
        start: -49,
        end: -33,
        events: ['儒术进一步影响朝政', '外戚势力渐起']
      },
      {
        name: '刘骜',
        title: '汉成帝',
        start: -33,
        end: -7,
        events: ['外戚王氏专权加剧', '朝政渐弛']
      },
      {
        name: '刘欣',
        title: '汉哀帝',
        start: -7,
        end: -1,
        events: ['短暂在位，未能扭转外戚格局']
      },
      {
        name: '刘衎',
        title: '汉平帝',
        start: -1,
        end: 5,
        events: ['王莽摄政，西汉名存实亡']
      },
      {
        name: '刘婴',
        title: '孺子婴',
        start: 6,
        end: 8,
        events: ['王莽称假皇帝，旋即篡汉建新']
      }
    ]
  },

  {
    id: 'gap-xin',
    gap: true,
    name: '新朝',
    fullName: '过渡 · 新莽',
    color: '#7a7468',
    span: '9 — 23',
    note: '王莽建新，复古改制失败。绿林、赤眉起义后，刘秀重建汉室。'
  },

  {
    id: 'han-east',
    name: '东汉',
    fullName: '汉朝 · 东汉',
    color: '#d96a54',
    span: '25 — 220',
    emperors: [
      {
        name: '刘秀',
        title: '汉光武帝',
        start: 25,
        end: 57,
        events: [
          '重建汉室，定都洛阳，史称光武中兴',
          '释奴减赋，加强集权与监察'
        ]
      },
      {
        name: '刘庄',
        title: '汉明帝',
        start: 57,
        end: 75,
        events: ['明章之治开端', '佛教经丝绸之路传入中原（白马寺传统说法）']
      },
      {
        name: '刘炟',
        title: '汉章帝',
        start: 75,
        end: 88,
        events: ['延续明章之治', '班超经营西域']
      },
      {
        name: '刘肇',
        title: '汉和帝',
        start: 88,
        end: 105,
        events: ['窦宪破北匈奴', '宦官开始参与中枢']
      },
      {
        name: '刘隆',
        title: '汉殇帝',
        start: 105,
        end: 106,
        events: ['幼帝短暂在位']
      },
      {
        name: '刘祜',
        title: '汉安帝',
        start: 106,
        end: 125,
        events: ['外戚宦官交替干政', '朝政渐衰']
      },
      {
        name: '刘保',
        title: '汉顺帝',
        start: 125,
        end: 144,
        events: ['梁氏外戚势力坐大']
      },
      {
        name: '刘炳',
        title: '汉冲帝',
        start: 144,
        end: 145,
        events: ['幼帝，梁冀专权']
      },
      {
        name: '刘缵',
        title: '汉质帝',
        start: 145,
        end: 146,
        events: ['被梁冀毒杀']
      },
      {
        name: '刘志',
        title: '汉桓帝',
        start: 146,
        end: 168,
        events: ['第一次党锢之祸', '宦官势力极盛']
      },
      {
        name: '刘宏',
        title: '汉灵帝',
        start: 168,
        end: 189,
        events: [
          '第二次党锢之祸',
          '黄巾起义爆发，东汉名存实亡'
        ]
      },
      {
        name: '刘辩',
        title: '汉少帝',
        start: 189,
        end: 189,
        events: ['董卓入京废立，少帝被废']
      },
      {
        name: '刘协',
        title: '汉献帝',
        start: 189,
        end: 220,
        events: [
          '董卓专权，迁都长安',
          '曹操迎帝许昌，“挟天子以令诸侯”',
          '220年禅让曹丕，东汉灭亡'
        ]
      }
    ]
  },

  {
    id: 'gap-three',
    gap: true,
    name: '三国两晋南北朝',
    fullName: '过渡 · 分裂时期',
    color: '#7a7468',
    span: '220 — 589',
    note:
      '曹魏、蜀汉、东吴三国鼎立，继以西晋短暂统一、东晋南渡与南北朝对峙。隋文帝杨坚结束长期分裂。'
  },

  {
    id: 'sui',
    name: '隋',
    fullName: '隋朝',
    color: '#8a7a5a',
    span: '581 — 618',
    emperors: [
      {
        name: '杨坚',
        title: '隋文帝',
        start: 581,
        end: 604,
        events: [
          '统一南北，创立三省六部与科举雏形',
          '开皇之治，修订《开皇律》'
        ]
      },
      {
        name: '杨广',
        title: '隋炀帝',
        start: 604,
        end: 618,
        events: [
          '开凿大运河，营建东都洛阳',
          '三征高句丽，民怨沸腾',
          '隋末大乱，江都被杀，隋亡'
        ]
      }
    ]
  },

  {
    id: 'tang',
    name: '唐',
    fullName: '唐朝',
    color: '#d4ab38',
    span: '618 — 907',
    emperors: [
      {
        name: '李渊',
        title: '唐高祖',
        start: 618,
        end: 626,
        events: ['太原起兵建唐，定都长安', '统一战争初步展开']
      },
      {
        name: '李世民',
        title: '唐太宗',
        start: 626,
        end: 649,
        events: [
          '玄武门之变即位，开创贞观之治',
          '虚心纳谏，任用房杜魏徵',
          '击败突厥，获“天可汗”尊号'
        ]
      },
      {
        name: '李治',
        title: '唐高宗',
        start: 649,
        end: 683,
        events: ['永徽之治，延续贞观格局', '武则天参政，“二圣临朝”']
      },
      {
        name: '李显',
        title: '唐中宗（第一次）',
        start: 684,
        end: 684,
        events: ['即位旋被武则天废黜']
      },
      {
        name: '李旦',
        title: '唐睿宗（第一次）',
        start: 684,
        end: 690,
        events: ['武则天临朝，唐祚名存实亡']
      },
      {
        name: '武曌',
        title: '武则天（武周）',
        start: 690,
        end: 705,
        events: [
          '称帝建周，中国历史上唯一女皇帝',
          '开殿试、破格用人，亦用酷吏',
          '神龙政变后退位，中宗复辟'
        ]
      },
      {
        name: '李显',
        title: '唐中宗（复辟）',
        start: 705,
        end: 710,
        events: ['复唐国号', '韦后干政，政局动荡']
      },
      {
        name: '李旦',
        title: '唐睿宗（复辟）',
        start: 710,
        end: 712,
        events: ['太平公主与李隆基争权', '禅位玄宗']
      },
      {
        name: '李隆基',
        title: '唐玄宗',
        start: 712,
        end: 756,
        events: [
          '开元盛世，唐代国力顶峰',
          '晚年怠政，安史之乱爆发',
          '马嵬驿事变，禅位肃宗'
        ]
      },
      {
        name: '李亨',
        title: '唐肃宗',
        start: 756,
        end: 762,
        events: ['灵武即位，组织平叛', '安史之乱进入后期']
      },
      {
        name: '李豫',
        title: '唐代宗',
        start: 762,
        end: 779,
        events: ['平定安史之乱余部', '藩镇割据局面形成']
      },
      {
        name: '李适',
        title: '唐德宗',
        start: 779,
        end: 805,
        events: ['两税法改革', '藩镇叛乱与泾原兵变']
      },
      {
        name: '李诵',
        title: '唐顺宗',
        start: 805,
        end: 805,
        events: ['永贞革新短暂推行', '旋即禅位']
      },
      {
        name: '李纯',
        title: '唐宪宗',
        start: 805,
        end: 820,
        events: ['元和中兴，一度削藩', '晚年被宦官所弑']
      },
      {
        name: '李恒',
        title: '唐穆宗',
        start: 820,
        end: 824,
        events: ['藩镇再起，中兴局面瓦解']
      },
      {
        name: '李湛',
        title: '唐敬宗',
        start: 824,
        end: 826,
        events: ['少年即位，朝政混乱']
      },
      {
        name: '李昂',
        title: '唐文宗',
        start: 826,
        end: 840,
        events: ['甘露之变失败，宦官势更盛']
      },
      {
        name: '李炎',
        title: '唐武宗',
        start: 840,
        end: 846,
        events: ['会昌灭佛', '会昌中兴短暂']
      },
      {
        name: '李忱',
        title: '唐宣宗',
        start: 846,
        end: 859,
        events: ['大中之治，政治相对清明']
      },
      {
        name: '李漼',
        title: '唐懿宗',
        start: 859,
        end: 873,
        events: ['庞勋起义等变乱频发', '唐末危机加深']
      },
      {
        name: '李儇',
        title: '唐僖宗',
        start: 873,
        end: 888,
        events: ['黄巢起义横扫中原', '长安失陷，唐室濒危']
      },
      {
        name: '李晔',
        title: '唐昭宗',
        start: 888,
        end: 904,
        events: ['藩镇与宦官争斗激烈', '被朱温控制']
      },
      {
        name: '李柷',
        title: '唐哀帝',
        start: 904,
        end: 907,
        events: ['朱温废唐称帝，唐朝灭亡，五代十国开始']
      }
    ]
  },

  {
    id: 'gap-five',
    gap: true,
    name: '五代十国',
    fullName: '过渡 · 五代十国',
    color: '#7a7468',
    span: '907 — 960',
    note: '中原五代更迭，南方十国并立。960年赵匡胤陈桥兵变建宋，逐步统一。'
  },

  {
    id: 'song-north',
    name: '北宋',
    fullName: '宋朝 · 北宋',
    color: '#4faaa3',
    span: '960 — 1127',
    emperors: [
      {
        name: '赵匡胤',
        title: '宋太祖',
        start: 960,
        end: 976,
        events: [
          '陈桥兵变黄袍加身，杯酒释兵权',
          '重文轻武，奠定宋朝国策',
          '基本统一南方'
        ]
      },
      {
        name: '赵光义',
        title: '宋太宗',
        start: 976,
        end: 997,
        events: ['灭北汉，完成中原大体统一', '两次北伐辽朝受挫']
      },
      {
        name: '赵恒',
        title: '宋真宗',
        start: 997,
        end: 1022,
        events: ['澶渊之盟，宋辽百年相对和平', '封禅泰山，崇道']
      },
      {
        name: '赵祯',
        title: '宋仁宗',
        start: 1022,
        end: 1063,
        events: [
          '仁宗盛治，士大夫政治活跃',
          '庆历新政短暂推行',
          '范仲淹、欧阳修、包拯同朝'
        ]
      },
      {
        name: '赵曙',
        title: '宋英宗',
        start: 1063,
        end: 1067,
        events: ['濮议之争', '在位短暂']
      },
      {
        name: '赵顼',
        title: '宋神宗',
        start: 1067,
        end: 1085,
        events: ['王安石变法全面展开', '新旧党争白热化']
      },
      {
        name: '赵煦',
        title: '宋哲宗',
        start: 1085,
        end: 1100,
        events: ['高太后临朝废新法', '亲政后绍述新法']
      },
      {
        name: '赵佶',
        title: '宋徽宗',
        start: 1100,
        end: 1126,
        events: [
          '书画艺术极盛，朝政腐败',
          '联金灭辽，引狼入室',
          '靖康之变前禅位钦宗'
        ]
      },
      {
        name: '赵桓',
        title: '宋钦宗',
        start: 1126,
        end: 1127,
        events: ['金军围汴，靖康之变', '徽钦二帝被俘，北宋灭亡']
      }
    ]
  },

  {
    id: 'song-south',
    name: '南宋',
    fullName: '宋朝 · 南宋',
    color: '#4faaa3',
    span: '1127 — 1279',
    emperors: [
      {
        name: '赵构',
        title: '宋高宗',
        start: 1127,
        end: 1162,
        events: [
          '南渡重建南宋，定都行在临安',
          '岳飞抗金后被十二道金牌召回',
          '绍兴和议，对金称臣纳贡'
        ]
      },
      {
        name: '赵昚',
        title: '宋孝宗',
        start: 1162,
        end: 1189,
        events: ['隆兴北伐受挫', '相对勤政，史称孝宗之治']
      },
      {
        name: '赵惇',
        title: '宋光宗',
        start: 1189,
        end: 1194,
        events: ['与太上皇孝宗关系紧张', '被迫退位']
      },
      {
        name: '赵扩',
        title: '宋宁宗',
        start: 1194,
        end: 1224,
        events: ['开禧北伐失败', '史弥远专权开始']
      },
      {
        name: '赵昀',
        title: '宋理宗',
        start: 1224,
        end: 1264,
        events: ['联蒙灭金', '理学官学化；后期朝政松弛']
      },
      {
        name: '赵禥',
        title: '宋度宗',
        start: 1264,
        end: 1274,
        events: ['贾似道专权', '元军南下压力加剧']
      },
      {
        name: '赵㬎',
        title: '宋恭帝',
        start: 1274,
        end: 1276,
        events: ['临安陷落，投降元朝']
      },
      {
        name: '赵昰',
        title: '宋端宗',
        start: 1276,
        end: 1278,
        events: ['南逃继续抗元', '病逝途中']
      },
      {
        name: '赵昺',
        title: '宋末帝',
        start: 1278,
        end: 1279,
        events: ['崖山海战失败', '陆秀夫负帝投海，南宋灭亡']
      }
    ]
  },

  {
    id: 'yuan',
    name: '元',
    fullName: '元朝',
    color: '#6488c9',
    span: '1271 — 1368',
    emperors: [
      {
        name: '忽必烈',
        title: '元世祖',
        start: 1271,
        end: 1294,
        events: [
          '定国号元，定都大都',
          '1279年灭南宋，完成统一',
          '推行行省制、驿站与纸币体系'
        ]
      },
      {
        name: '铁穆耳',
        title: '元成宗',
        start: 1294,
        end: 1307,
        events: ['守成之君', '对外扩张放缓']
      },
      {
        name: '海山',
        title: '元武宗',
        start: 1307,
        end: 1311,
        events: ['滥赏与财政紧张']
      },
      {
        name: '爱育黎拔力八达',
        title: '元仁宗',
        start: 1311,
        end: 1320,
        events: ['恢复科举', '汉化政策推进']
      },
      {
        name: '硕德八剌',
        title: '元英宗',
        start: 1320,
        end: 1323,
        events: ['至治改革', '南坡之变被弑']
      },
      {
        name: '也孙铁木儿',
        title: '元泰定帝',
        start: 1323,
        end: 1328,
        events: ['政局相对平稳', '身后引发两都之战']
      },
      {
        name: '图帖睦尔',
        title: '元文宗',
        start: 1328,
        end: 1332,
        events: ['两都之战后即位', '崇文兴学']
      },
      {
        name: '懿璘质班',
        title: '元宁宗',
        start: 1332,
        end: 1332,
        events: ['幼帝短暂在位']
      },
      {
        name: '妥懽帖睦尔',
        title: '元顺帝',
        start: 1333,
        end: 1368,
        events: [
          '元末腐败与天灾交织',
          '红巾军起义爆发',
          '明军入大都，元朝在中原统治结束'
        ]
      }
    ]
  },

  {
    id: 'ming',
    name: '明',
    fullName: '明朝',
    color: '#e2604e',
    span: '1368 — 1644',
    emperors: [
      {
        name: '朱元璋',
        title: '明太祖',
        start: 1368,
        end: 1398,
        events: [
          '开国南京，废丞相，高度集权',
          '胡蓝之狱大杀功臣',
          '制定《大明律》，编制户籍黄册'
        ]
      },
      {
        name: '朱允炆',
        title: '建文帝',
        start: 1398,
        end: 1402,
        events: ['削藩激变', '靖难之役失败，下落成谜']
      },
      {
        name: '朱棣',
        title: '明成祖',
        start: 1402,
        end: 1424,
        events: [
          '靖难夺位，迁都北京',
          '郑和七下西洋',
          '编纂《永乐大典》，五征漠北'
        ]
      },
      {
        name: '朱高炽',
        title: '明仁宗',
        start: 1424,
        end: 1425,
        events: ['仁宣之治开端', '与民休息']
      },
      {
        name: '朱瞻基',
        title: '明宣宗',
        start: 1425,
        end: 1435,
        events: ['仁宣之治', '罢西洋远航']
      },
      {
        name: '朱祁镇',
        title: '明英宗',
        start: 1435,
        end: 1449,
        events: ['土木之变被俘', '开启夺门复辟前的危机']
      },
      {
        name: '朱祁钰',
        title: '明代宗（景泰）',
        start: 1449,
        end: 1457,
        events: ['于谦领导北京保卫战', '英宗复辟后退位']
      },
      {
        name: '朱祁镇',
        title: '明英宗（天顺复辟）',
        start: 1457,
        end: 1464,
        events: ['夺门之变复位', '杀于谦']
      },
      {
        name: '朱见深',
        title: '明宪宗',
        start: 1464,
        end: 1487,
        events: ['汪直西厂专权', '朝政时弛时张']
      },
      {
        name: '朱祐樘',
        title: '明孝宗',
        start: 1487,
        end: 1505,
        events: ['弘治中兴，政治相对清明']
      },
      {
        name: '朱厚照',
        title: '明武宗',
        start: 1505,
        end: 1521,
        events: ['正德乱政，豹房嬉游', '刘瑾专权']
      },
      {
        name: '朱厚熜',
        title: '明世宗',
        start: 1521,
        end: 1566,
        events: ['大礼议', '嘉靖中后期崇道怠政，东南倭患']
      },
      {
        name: '朱载垕',
        title: '明穆宗',
        start: 1566,
        end: 1572,
        events: ['隆庆开关，恢复海上贸易']
      },
      {
        name: '朱翊钧',
        title: '明神宗',
        start: 1572,
        end: 1620,
        events: [
          '张居正改革（万历初）',
          '万历怠政数十年不上朝',
          '万历三大征；萨尔浒之战后辽东危机'
        ]
      },
      {
        name: '朱常洛',
        title: '明光宗',
        start: 1620,
        end: 1620,
        events: ['在位一月，红丸案']
      },
      {
        name: '朱由校',
        title: '明熹宗',
        start: 1620,
        end: 1627,
        events: ['魏忠贤阉党专权', '东林党受打压']
      },
      {
        name: '朱由检',
        title: '明思宗（崇祯）',
        start: 1627,
        end: 1644,
        events: [
          '勤政却无力回天',
          '李自成破北京，自缢煤山',
          '明朝灭亡，“君王死社稷”'
        ]
      }
    ]
  },

  {
    id: 'qing',
    name: '清',
    fullName: '清朝',
    color: '#ddab2e',
    span: '1636 — 1912',
    emperors: [
      {
        name: '皇太极',
        title: '清太宗',
        start: 1636,
        end: 1643,
        events: ['改国号大清', '完善八旗与中央机构']
      },
      {
        name: '福临',
        title: '清世祖（顺治）',
        start: 1643,
        end: 1661,
        events: [
          '1644年清军入关，定鼎北京',
          '逐步消灭南明与农民军余部'
        ]
      },
      {
        name: '玄烨',
        title: '清圣祖（康熙）',
        start: 1661,
        end: 1722,
        events: [
          '智擒鳌拜，平定三藩',
          '统一台湾，抗击沙俄，三征噶尔丹',
          '开创康乾盛世；亦有文字狱'
        ]
      },
      {
        name: '胤禛',
        title: '清世宗（雍正）',
        start: 1722,
        end: 1735,
        events: [
          '设军机处，皇权空前集中',
          '摊丁入亩等税制改革',
          '整顿吏治，严苛高效'
        ]
      },
      {
        name: '弘历',
        title: '清高宗（乾隆）',
        start: 1735,
        end: 1796,
        events: [
          '十全武功，疆域与国力达峰',
          '编纂《四库全书》',
          '晚年吏治松弛，禅位嘉庆仍训政'
        ]
      },
      {
        name: '颙琰',
        title: '清仁宗（嘉庆）',
        start: 1796,
        end: 1820,
        events: ['惩治和珅', '白莲教等起义频发，盛世消退']
      },
      {
        name: '旻宁',
        title: '清宣宗（道光）',
        start: 1820,
        end: 1850,
        events: [
          '鸦片战争爆发，《南京条约》签订',
          '中国开始沦为半殖民地半封建社会'
        ]
      },
      {
        name: '奕詝',
        title: '清文宗（咸丰）',
        start: 1850,
        end: 1861,
        events: [
          '太平天国起义',
          '第二次鸦片战争，火烧圆明园'
        ]
      },
      {
        name: '载淳',
        title: '清穆宗（同治）',
        start: 1861,
        end: 1875,
        events: ['两宫太后垂帘听政', '洋务运动兴起']
      },
      {
        name: '载湉',
        title: '清德宗（光绪）',
        start: 1875,
        end: 1908,
        events: [
          '甲午战争惨败，《马关条约》',
          '戊戌变法失败被囚',
          '八国联军侵华，《辛丑条约》'
        ]
      },
      {
        name: '溥仪',
        title: '宣统帝',
        start: 1908,
        end: 1912,
        events: [
          '幼龄即位，摄政王载沣监国',
          '辛亥革命爆发',
          '1912年2月退位，中国帝制终结'
        ]
      }
    ]
  }
]

export function fmtReign(start, end) {
  const a = start < 0 ? `前${-start}` : `${start}`
  const b = end < 0 ? `前${-end}` : `${end}`
  if (start === end) return `${a}年`
  return `${a} — ${b}年`
}

export function countEmperors() {
  return emperorEras.reduce((n, e) => n + (e.emperors?.length || 0), 0)
}

export default emperorEras
