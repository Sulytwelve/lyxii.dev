import { translator, type Locale } from './i18n';
export const SITE = {
  domain:'lyxii.dev', url:'https://lyxii.dev',
  title:'lyxii.dev — Suly / Lyxii · Personal Portal',
  description:'Personal portal of Suly (Sulytwelve): embedded systems, Rust, local AI, music and the original character Lyxii.',
  author:'Suly', handle:'Sulytwelve', rev:'REV 2026.12', github:'https://github.com/Sulytwelve',
} as const;
export const image = (name: string) => '/images/lyxii-v2/' + name + '.webp';
export function siteData(lang: Locale) {
  const t = translator(lang);
  const row = (key: string, value: string) => ({key,value});
  return {
    title:t(SITE.title,'lyxii.dev — Suly / Lyxii · 个人主页'),
    description:t(SITE.description,'Suly（Sulytwelve）的个人主页：嵌入式系统、Rust、本地 AI、音乐与原创角色 Lyxii。'),
    specs:[
      row(t('OPERATOR','署名'),'Suly / Sulytwelve / Lyxii'),
      row(t('DISCIPLINE','专业方向'),t('Data Science & Big Data · Hardware & Systems','数据科学与大数据技术 · 硬件与系统开发')),
      row(t('SYSTEMS','系统环境'),'Windows 11 · Arch Linux · niri'),
      row(t('DEV MACHINES','开发设备'),'HP EliteBook 845 G10 · ThinkPad X270'),
      row(t('CORE STACK','技术栈'),'Embedded C · Rust / Axum · Python · PostgreSQL'),
      row(t('LOCAL AI','本地 AI'),'llama.cpp · ROCm · PyTorch'),
      row(t('COMPETITIONS','竞赛经历'),t('National Undergraduate Electronics Design Contest (TI Cup)','全国大学生电子设计竞赛（TI 杯）')),
      row(t('ETHOS','工程偏好'),t('Simple, predictable, low-overhead systems','简洁、可预测、低开销的系统')),
    ],
    nodes:[
      {id:'NODE-01',host:'lyxii.dev',url:'https://lyxii.dev',role:t('Personal Portal & Character Atelier','个人主页与角色设定'),badge:t('THIS NODE','本站'),status:t('STATIC EDGE','静态边缘部署'),summary:t('A starting point for my projects, interests, technical notes and original character Lyxii.','我的个人入口，记录项目、兴趣、技术笔记和原创角色 Lyxii。'),stack:['Astro','Cloudflare Pages',t('Character design','角色设计')],isCurrent:true},
      {id:'NODE-02',host:'lyxii.space',url:'https://lyxii.space',role:t('AI-Created Projects','纯 AI 创作站点'),badge:'AI LAB',status:t('VERCEL DEPLOYED','Vercel 部署'),summary:t('A collection of sites, tools, tutorials and experiments created entirely with AI, deployed on Vercel.','由 AI 全程打造的网站、工具、教程和实验集中于此，使用 Vercel 部署。'),stack:['Vercel',t('AI-created','纯 AI 创作'),t('Experiments','实验')],isCurrent:false},
      {id:'NODE-03',host:'sulyhub.cn',url:'https://sulyhub.cn',role:t('Hand-Written Engineering','手写代码与工程实践'),badge:t('ENGINEERING','工程'),status:'RUST / AXUM',summary:t('My hand-written engineering work, including Rust SSR, embedded electronics, Linux and system design.','记录我自己编写的工程项目，包括 Rust SSR、嵌入式电子技术、Linux 和系统设计。'),stack:['Rust / Axum','Embedded C','Arch Linux'],isCurrent:false},
    ],
    projects:[
      {id:'PROJ-01',title:t('LogPipe — distributed log analysis','LogPipe — 多节点日志采集分析'),status:t('THESIS · IN DEVELOPMENT','毕业设计 · 开发中'),desc:t('A multi-node log collection and analysis system supporting custom online parsing rules, with collection agents, buffering, routing, storage and analysis.','支持自定义在线解析规则的多节点日志采集分析系统，包含采集 Agent、缓冲、路由、存储和分析。'),stack:['Rust','Next.js','PostgreSQL','Drain'],url:'https://logpipe-tutorial.lyxii.space/',link:t('AI-generated tutorial','AI 生成教程')},
      {id:'PROJ-02',title:t('lily-nest — personal web systems','lily-nest — 个人 Web 系统'),status:t('WEB ENGINEERING','Web 工程'),desc:t('A Rust server-rendered site with lightweight API endpoints and a minimal request footprint.','基于 Rust 服务端渲染搭建的站点，提供轻量 API，注重减少页面请求。'),stack:['Rust','Axum','SSR'],url:'https://sulyhub.cn',link:t('Engineering site','工程站点')},
      {id:'PROJ-03',title:t('Battery protection & embedded hardware','电池保护与嵌入式硬件'),status:t('HARDWARE EXPERIENCE','硬件开发经历'),desc:t('Experience designing 1S–7S battery protection boards, including circuit design, prototyping, testing and MCU development.','具有 1S–7S 电池保护板设计与开发经历，涉及电路设计、打样、测试和 MCU 开发。'),stack:['STM32','TI MSPM0','PCB','C'],url:'',link:''},
    ],
    interests:[
      {title:t('Hardware & systems','硬件与系统'),desc:t('From embedded C and board design to Rust services and lightweight Linux environments. I enjoy building things that actually run.','从嵌入式 C、电路板设计到 Rust 服务和轻量 Linux 环境，我喜欢做真正能够运行的东西。')},
      {title:t('Audio & music','音乐与 Hi-Fi'),desc:t('City Pop, classic rock and memorable melodies. Current setup: TANCHJIM KASIER earphones with the Snow Flower (雪之华) DAC/amp.','喜欢 City Pop、经典摇滚和有记忆点的旋律。现用 TANCHJIM KASIER 耳机与雪之华耳放。')},
      {title:t('Original character & illustration','原创角色与插画'),desc:t('Lyxii is my visual identity: pink short hair, grey-purple eyes and plum-colored clothing with iridescent trim.','Lyxii 是我的视觉形象：粉色短发、灰紫色眼睛、深梅紫色衣服和镭射布料边缘。')},
    ],
    works:[
      {title:t('Date A Live','约会大作战'),subtitle:'Date A Live',note:t('A long-running favorite; seasons 3–5.','长期追看的作品，第三至第五季。')},
      {title:t('Cosmic Princess Kaguya!','超时空辉夜姬'),subtitle:'Cosmic Princess Kaguya!',note:t('Enjoyed the story and music.','喜欢它的故事与音乐。')},
      {title:t('Re:ZERO − Starting Life in Another World','Re:从零开始的异世界生活'),subtitle:'Re:ZERO',note:t('The Water Gate City and Pleiades Watchtower arcs.','水门都市篇与贤者之塔篇。')},
      {title:'SSSS.GRIDMAN',subtitle:t('Tokusatsu / animation','特摄 / 动画'),note:t('Tokusatsu-inspired animation.','特摄风格动画。')},
    ],
    tracks:[
      {slot:'TRK-01',title:'Plastic Love',artist:t('Mariya Takeuchi','竹内玛莉亚'),genre:'City Pop',mood:t('Late-night groove','夜晚的律动')},
      {slot:'TRK-02',title:'Stay With Me',artist:t('Miki Matsubara','松原美纪'),genre:'City Pop',mood:t('Nostalgic rhythm','怀旧节奏')},
      {slot:'TRK-03',title:t('Boundless Oceans, Vast Skies','海阔天空'),artist:'Beyond',genre:t('Classic Rock','经典摇滚'),mood:t('Especially the guitar outro','尤其喜欢吉他尾奏')},
      {slot:'TRK-04',title:t('Cosmic Princess Kaguya!','超时空辉夜姬'),artist:t('Original soundtrack','原声音乐'),genre:'OST',mood:t('Story and music','故事与音乐')},
      {slot:'TRK-05',title:'UNI-VERSE',artist:t('Masayoshi Oishi','大石昌良'),genre:'OST',mood:t('Imagination and nostalgia','想象力与怀旧感')},
    ],
    palette:[
      {name:t('Sakura Pink','樱花粉'),hex:'#FECEDC',role:t('Hair highlight','头发亮色')},
      {name:t('Soft Blush','柔粉白'),hex:'#FAECEF',role:t('Light accent','浅色点缀')},
      {name:t('Lilac','淡紫'),hex:'#D7B7DF',role:t('Iris & cool accents','虹膜与冷色点缀')},
      {name:t('Muted Plum','柔梅紫'),hex:'#A27492',role:t('Ribbon & midtones','蝴蝶结与中间调')},
      {name:t('Deep Plum','深梅紫'),hex:'#83536E',role:t('Dress color','衣服主色')},
      {name:t('Prism sample','镭射色样'),hex:'#DEC1DA',role:t('One sample from iridescent trim','镭射面料的一处取色')},
    ],
    character:[
      row(t('NAME','名称'),'Lyxii'),
      row(t('CREATOR','创作者'),'Suly / Sulytwelve'),
      row(t('HEIGHT','设定身高'),'168 cm'),
      row(t('HAIR','头发'),t('Pink short hair with a compact silhouette.','粉色短发，发型轮廓较贴合。')),
      row(t('EYES','眼睛'),t('Grey-purple eyes.','灰紫色眼睛。')),
      row(t('HAIR CLIP','发夹'),t('Silver cursive Lyxii clip with two glowing purple dots.','银色 Lyxii 手写体发夹，两个发光的紫色圆点。')),
      row(t('DRESS','裙装'),t('Deep plum long-sleeve pleated dress, with a bow and pearl center.','深梅紫色长袖褶裙，领口蝴蝶结中央有珍珠装饰。')),
      row(t('TRIM','布料边缘'),t('Iridescent holographic fabric on the collar, cuffs and layered hem.','领口、袖口和层叠裙摆使用镭射质感布料。')),
      row(t('FOOTWEAR','鞋袜'),t('Dark tights and glossy double-buckle platform Mary Janes.','深色连裤袜与亮面双扣厚底玛丽珍鞋。')),
      row(t('BROOCH','胸针'),t('Butter Cat brooch — the signature motif.','黄油猫胸针，标志性配饰。')),
    ],
    views:[
      {id:'front',label:t('Front','正面'),src:image('view-front'),note:t('Full-body standing reference','全身站立参考')},
      {id:'side',label:t('Side','侧面'),src:image('view-side'),note:t('Profile and garment silhouette','侧面与服装轮廓')},
      {id:'back',label:t('Back','背面'),src:image('view-back'),note:t('Short hair, back collar and skirt hem','短发、背面领口和裙摆')},
      {id:'sheet',label:t('Full sheet','完整设定图'),src:image('reference-sheet'),note:t('Complete reference sheet · 1199 × 1312 px','完整设定图 · 1199 × 1312 px')},
    ],
    closeups:[
      {id:'portrait',label:t('Portrait','正面特写'),src:image('portrait'),caption:t('Front portrait with the signature clip and collar.','正面肖像，展示标志性发夹与领口。')},
      {id:'portrait-alt',label:t('Alternate angle','侧角度'),src:image('portrait-alt'),caption:t('Close-up of pink short hair.','粉色短发的近景。')},
      {id:'detail-back',label:t('Back collar','后领'),src:image('detail-back'),caption:t('Holographic fabric across the back collar.','后领的镭射质感布料。')},
      {id:'detail-eye',label:t('Eye','眼睛'),src:image('detail-eye'),caption:t('Grey-purple iris details.','灰紫色虹膜细节。')},
      {id:'detail-hairclip-close',label:t('Clip','发夹'),src:image('detail-hairclip-close'),caption:t('A closer view of the two glowing dots.','两颗发光圆点的近景。')},
    ],
    details:[
      {id:'DTL-01',title:t('Hair clip','发夹'),src:image('detail-hairclip'),spec:t('Silver cursive lettering and two luminous purple dots.','银色手写体与两颗紫色发光圆点。')},
      {id:'DTL-02',title:t('Butter Cat brooch','黄油猫胸针'),src:image('detail-brooch'),spec:t('Cat-shaped brooch with a butter motif.','带黄油方块的猫形胸针。')},
      {id:'DTL-03',title:t('Collar & ribbon','领口与蝴蝶结'),src:image('detail-collar'),spec:t('Iridescent collar and dark plum bow.','镭射领口与深梅紫蝴蝶结。')},
      {id:'DTL-04',title:t('Cuff detail','袖口细节'),src:image('detail-cuff'),spec:t('Holographic trim with twin buttons.','镭射布料与两枚纽扣。')},
      {id:'DTL-05',title:t('Hem detail','裙摆细节'),src:image('detail-hem'),spec:t('Iridescent outer edge under the pleated skirt.','褶裙下方的镭射布料边缘。')},
      {id:'DTL-06',title:t('Shoes','鞋子'),src:image('detail-shoes'),spec:t('Glossy double-buckle platform shoes.','亮面双扣厚底鞋。')},
    ],
  };
}


