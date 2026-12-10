const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const seedPath = path.resolve(__dirname, '../seed-data.js');
const lrcPath = '/Users/zhengweizhi/Downloads/D.O. - That\'s okay.lrc';
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(seedPath, 'utf8'), context);

const details = [
  ['숱하게 스쳐간','蘇他給 斯秋甘','無數次掠過','suthage seuchyeogan'],
  ['감정들에 무뎌지는 감각','甘炯得雷 木丟基嫩 甘嘎','對情感逐漸麻木的感覺','gamjeongdeure mudyeojineun gamgak'],
  ['언제부턴가 익숙해져 버린','翁接不通嘎 一蘇給啾 波林','不知從何時開始變得習慣','eonjebuteonga iksukhaejyeo beorin'],
  ['마음을 숨기는 법들 Oh oh oh','馬恩木 孫基嫩 波得 Oh oh oh','那些隱藏內心的方法','maeumeul sumgineun beopdeul Oh oh oh'],
  ['난 어디쯤에 와 있나','南 歐迪之美 哇 因那','我走到哪裡了呢','nan eodijjeume wa itna'],
  ['앞만 보고 달려오기만 했던','安滿 波勾 達留歐基滿 黑東','一路只顧著向前奔跑','apman bogo dallyeoogiman haetdeon'],
  ['돌아보는 것도 왠지 겁이 나','偷拉波嫩 勾都 溫基 勾比 那','不知為何連回頭看都害怕','doraboneun geotdo waenji geobi na'],
  ['미뤄 둔 얘기들','米囉 敦 耶基得','那些被擱置的話','mirwo dun yaegideul'],
  ['시간이 가듯 내 안엔','西甘尼 卡特 內 安嫩','就像時間流逝，在我心裡','sigani gadeut nae anen'],
  ['행복했었던 때론','亨波給搜東 待龍','曾經幸福的時候','haengbokhaesseotdeon ttaeron'],
  ['가슴이 저릴 만큼 눈물겨운 날도','卡斯米 啾里兒 滿肯 努木勾溫 那兒都','也有心痛得令人落淚的日子','gaseumi jeoril mankeum nunmulgyeoun naldo'],
  ['매일 같이 뜨고 지는 태양과','梅一兒 卡七 特勾 基嫩 太陽瓜','如同每天升起又落下的太陽','maeil gachi tteugo jineun taeyanggwa'],
  ['저 달처럼 자연스레 보내','啾 達秋龍 加永斯雷 波內','和那月亮一樣自然地送走','jeo dalcheoreom jayeonseure bonae'],
  ['때론 울고 (A-yo) 때론 웃고 (A-yo)','待龍 屋兒勾 A-yo 待龍 屋勾 A-yo','有時哭泣，有時歡笑','ttaeron ulgo A-yo ttaeron utgo A-yo'],
  ['기대하고 (A-yo) 아파하지 (A-yo)','基代哈勾 A-yo 阿帕哈基 A-yo','懷抱期待，也會痛苦','gidaehago A-yo apahaji A-yo'],
  ['다시 설레고 (A-yo) 무뎌지고 (A-yo)','打西 搜雷勾 A-yo 木丟基勾 A-yo','再次心動，也漸漸麻木','dasi seollego A-yo mudyeojigo A-yo'],
  ['마음이 가는 대로 있는 그대로','馬恩米 卡嫩 待樓 一嫩 可待樓','隨心而行，保持原本的樣子','maeumi ganeun daero inneun geudaero'],
  ['수많은 별이 그랬듯이','蘇馬嫩 波里 可雷特西','就像無數星星一直以來那樣','sumaneun byeori geuraetdeusi'],
  ['언제나 같은 자리','翁接那 卡吞 加里','永遠在同一個位置','eonjena gateun jari'],
  ['제 몫의 빛으로 환하게 비출 테니','接 某塞 比秋樓 煥哈給 比秋兒 特尼','會以屬於自己的光芒明亮照耀','je moksui bicheuro hwanhage bichul teni'],
  ['숨기지 말고 너를 보여 줄래 편히','孫基基 馬兒勾 諾冷 波優 揪雷 拼尼','不要隱藏，能自在地讓我看見你嗎','sumgiji malgo neoreul boyeo jullae pyeonhi'],
  ['네 모습 그대로 그래 괜찮아 괜찮아도','內 某森 可待樓 可雷 肯洽拿 肯洽拿都','就照你原本的樣子，沒關係，即使如此也沒關係','ne moseup geudaero geurae gwaenchana gwaenchanado'],
  ['오늘 난 처음으로','歐嫩 南 秋恩木樓','今天我第一次','oneul nan cheoeumeuro'],
  ['솔직한 내 마음을 마주해','搜基看 內 馬恩木 馬秋嘿','坦然面對自己真實的心','soljikhan nae maeumeul majuhae'],
  ['거울 앞에 서는 것도 머뭇대','勾屋 阿配 搜嫩 勾都 某木代','就連站在鏡子前也躊躇','geoul ape seoneun geotdo meomutdae'],
  ['이 표정은 또 왜 이리도 어색해','依 飄炯恩 偷 威 依里都 歐塞給','這表情怎麼又如此生疏','i pyojeongeun tto wae irido eosaekhae'],
  ['아름다운 건 늘 소중하고','阿冷打溫 公 嫩 搜中哈勾','美麗的事物總是珍貴','areumdaun geon neul sojunghago'],
  ['잠시 머물다 아득히 멀어져도','江西 某木達 阿得西 某囉啾都','即使短暫停留後遙遠離去','jamsi meomulda adeukhi meoreojyeodo'],
  ['늘 마주 보듯 평범한','嫩 馬秋 波特 平波滿','如同總是相望般平凡','neul maju bodeut pyeongbeomhan'],
  ['일상을 채울 마음의 눈','一兒桑恩 切屋兒 馬恩美 努','填滿日常的心靈之眼','ilsangeul chaeul maeumui nun'],
  ['그 안에 감춰 둔 외로움도','可 安內 甘秋 敦 威樓恩都','藏在其中的孤獨也好','geu ane gamchwo dun oeroumdo'],
  ['잠시 머물 수 있게 해','江西 某木兒 蘇 一給 嘿','讓它能暫時停留','jamsi meomul su itge hae'],
  ['그저 바라봐','可啾 帕拉波哇','只要靜靜看著','geujeo barabwa'],
  ['부드러운 바람이 불면','不得樓溫 帕藍米 不兒謬','當柔和的風吹起','budeureoun barami bulmyeon'],
  ['마음을 열어 지나갈 하루야','馬恩木 優囉 基那嘎兒 哈路呀','敞開心扉，這一天終會過去','maeumeul yeoreo jinagal haruya'],
  ['두 손에 가득 채워질 추억들은 Oh oh oh','吐 搜內 卡得 切我基兒 秋歐得恩 Oh oh oh','將裝滿雙手的回憶','du sone gadeuk chaewojil chueokdeureun Oh oh oh'],
  ['소중한 우리 이야기','搜中韓 屋里 依呀基','是我們珍貴的故事','sojunghan uri iyagi'],
  ['진심이 담긴 마음이','今西米 譚金 馬恩米','若這顆盛載真心的心','jinsimi damgin maeumi'],
  ['시간이 지나 다시 기억할 수 있다면','西甘尼 基那 打西 基歐卡兒 蘇 一打謬','在時間過去後仍能再次記起','sigani jina dasi gieokhal su itdamyeon'],
  ['말할 수 있을까','馬拉兒 蘇 一斯兒嘎','是否能夠說出口','malhal su isseulkka'],
  ['너도 행복했다고','諾都 亨波給打勾','你也曾經幸福過','neodo haengbokhaetdago'],
  ['너와 울고 (A-yo) 같이 웃고 (A-yo)','諾哇 屋兒勾 A-yo 卡七 屋勾 A-yo','與你一同哭泣、一同歡笑','neowa ulgo A-yo gachi utgo A-yo'],
  ['기대하고 (A-yo) 아파했지 (A-yo)','基代哈勾 A-yo 阿帕黑基 A-yo','曾懷抱期待，也曾痛苦','gidaehago A-yo apahaetji A-yo'],
  ['모든 걸 쏟고 (A-yo) 사랑하고 (A-yo)','某登 勾兒 搜勾 A-yo 撒浪哈勾 A-yo','傾注一切，也曾相愛','modeun geol ssotgo A-yo saranghago A-yo'],
  ['말하지 못할 고민거리','馬拉基 某他兒 勾民勾里','說不出口的煩惱','malhaji mothal gominggeori'],
  ['깊게 상처 난 자리','基給 桑秋 南 加里','深深受傷的位置','gipge sangcheo nan jari'],
  ['늘 같은 속도로 흘러가는 시간이','嫩 卡吞 搜都樓 赫樓卡嫩 西甘尼','始終以相同速度流逝的時間','neul gateun sokdoro heulleoganeun sigani'],
  ['언제나 그랬듯이 씻어 내 줄 테니','翁接那 可雷特西 西搜 內 揪兒 特尼','會如往常般將一切洗去','eonjena geuraetdeusi ssiseo nae jul teni'],
  ['흐르듯 살아도 그냥 괜찮아 괜찮아도','赫冷特 撒拉都 可娘 肯洽拿 肯洽拿都','順其自然地生活也沒關係，即使如此也沒關係','heureudeut sarado geunyang gwaenchana gwaenchanado'],
];

const detailMap = new Map(details.map(([ko, phonetic, translation, romanization]) => [ko, { phonetic, translation, romanization }]));
const lrc = fs.readFileSync(lrcPath, 'utf8').replaceAll('\u00a0', ' ');
const parsed = [...lrc.matchAll(/^\[(\d+):(\d+(?:\.\d+)?)\](.*)$/gm)]
  .map((m) => ({ time: Number(m[1]) * 60 + Number(m[2]), ko: m[3].trim() }))
  .filter((row) => row.ko)
  .map((row) => ({ ...row, ko: row.ko.replaceAll('(Hey yo)', '(A-yo)') }));

function cheerSegments(text) {
  const pattern = /(\(A-yo\)|괜찮아 괜찮아)/g;
  if (!pattern.test(text)) return undefined;
  pattern.lastIndex = 0;
  const segments = [];
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > cursor) segments.push({ text: text.slice(cursor, match.index), cheer: false });
    segments.push({ text: match[0], cheer: true });
    cursor = match.index + match[0].length;
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor), cheer: false });
  return segments;
}

function makeLines(delta = 0) {
  return parsed.map((row, index) => {
    const detail = detailMap.get(row.ko);
    if (!detail) throw new Error(`Missing four-layer details: ${row.ko}`);
    const line = {
      time: +(row.time + delta).toFixed(2),
      end: +(((parsed[index + 1]?.time ?? 221) + delta) - 0.08).toFixed(2),
      type: 'singer',
      lineId: `l${String(index).padStart(3, '0')}`,
      ko: row.ko,
      ...detail,
    };
    const segments = cheerSegments(row.ko);
    if (segments) line.segments = segments;
    return line;
  });
}

const song = {
  id: 'concert-19-that-s-okay',
  artist: '都敬秀 D.O.',
  title: "괜찮아도 괜찮아 (That's okay)",
  album: "That's okay - Single",
  color: '#f18ab2',
  sources: [
    {
      id: 'tutorial',
      name: 'Doh it！台灣應援團隊教學',
      kind: 'tutorial',
      youtube: 'W3qnKPQAWLk',
      sourceUrl: 'https://www.youtube.com/watch?v=W3qnKPQAWLk',
      offset: 0,
      lines: makeLines(0),
    },
    {
      id: 'original',
      name: 'SMTOWN 官方 MV',
      kind: 'original',
      youtube: 'j2aQ_NqeTNw',
      sourceUrl: 'https://www.youtube.com/watch?v=j2aQ_NqeTNw',
      offset: 0,
      lines: makeLines(0),
    },
  ],
  activeSource: 'tutorial',
  lines: makeLines(0),
};

const index = context.window.CHEER_SEED.findIndex((item) => item.id === song.id);
if (index < 0) throw new Error("That's okay placeholder not found");
if (parsed.length !== 59) throw new Error(`Expected 59 lyric lines, got ${parsed.length}`);
if (context.window.CHEER_SEED.some((item, i) => i !== index && item.title === song.title)) throw new Error('Duplicate song found');
context.window.CHEER_SEED[index] = song;
fs.writeFileSync(seedPath, `// Public initial data for first-time visitors.\nwindow.CHEER_SEED=${JSON.stringify(context.window.CHEER_SEED, null, 2)};\n`);
