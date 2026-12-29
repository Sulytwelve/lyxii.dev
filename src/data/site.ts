import lyxiiAdbArchitecture from '../assets/site/lyxii-adb-architecture.svg?url';
import logweaveArchitecture from '../assets/site/logweave-architecture.svg?url';
import lilyNestArchitecture from '../assets/site/lily-nest-architecture.svg?url';
import { localPath, translator, type Locale } from './i18n';
export const SITE = {
  domain:'lyxii.dev', url:'https://lyxii.dev',
  title:'lyxii.dev — Lyxii · Personal Portal',
  description:'Personal portal of Lyxii: embedded systems as a hobby, Rust, local AI experiments, music and the original character Lyxii.',
  author:'Lyxii', authorZh:'梨希 Lyxii', developer:'Sulytwelve', alias:'Suly', aliasZh:'苏梨 Suly', rev:'REV 2026.12', githubProfiles:['Sulytwelve','chixiaoshu'],
} as const;
export const image = (name: string) => '/images/lyxii-v2/' + name + '.webp';
export function siteData(lang: Locale) {
  const t = translator(lang);
  const row = (key: string, value: string) => ({key,value});
  const kaguya = t('Cosmic Princess Kaguya!','超时空辉夜姬');
  return {
    title:t(SITE.title,'lyxii.dev — 梨希 Lyxii · 个人主页'),
    description:t(SITE.description,'梨希 Lyxii 的个人主页：嵌入式兴趣、Rust、本地 AI 实验、音乐与原创角色 Lyxii。'),
    specs:[
      row(t('DEVELOPER HANDLE','开发者账号'),SITE.developer),
      row(t('ALIAS','别名'),t(SITE.alias,SITE.aliasZh)),
      row(t('EDUCATION','专业背景'),t('IoT Application Technology (associate program) · Data Science & Big Data Technology (undergraduate program)','物联网应用技术（专科） · 数据科学与大数据技术（本科）')),
      row(t('HARDWARE EXPERIENCE','硬件开发经历'),t('Battery protection board design · PCB schematics and layout','电池保护板设计 · PCB 原理图与布局布线')),
      row(t('SYSTEMS','系统环境'),'Windows 11 · Arch Linux · niri'),
      row(t('DEV MACHINES','开发设备'),'HP EliteBook 845 G10 · ThinkPad X270'),
      row(t('EMBEDDED HOBBY','嵌入式兴趣'),t('Small microcontroller projects in C','用 C 做一些微控制器小实验')),
      row(t('CORE STACK','技术栈'),'Embedded C · Rust / Axum · Python · PostgreSQL'),
      row(t('LOCAL AI EXPERIMENTS','本地 AI 实验'),t('Local inference with llama.cpp and ROCm · Tried OCR training','用 llama.cpp 和 ROCm 试跑本地模型 · 尝试过文字识别训练')),
      row(t('COMPETITIONS','竞赛经历'),t('National Undergraduate Electronics Design Contest (TI Cup)','全国大学生电子设计竞赛（TI 杯）')),
      row(t('ETHOS','工程偏好'),t('Simple, predictable, low-overhead systems','简洁、可预测、低开销的系统')),
    ],
    nodes:[
      {id:'NODE-01',host:'lyxii.dev',url:'https://lyxii.dev',role:t('Personal Portal & Character Atelier','个人主页与角色设定'),badge:t('THIS NODE','本站'),status:t('STATIC EDGE','静态边缘部署'),summary:t('A starting point for my projects, interests, technical notes and original character Lyxii.','我的个人入口，记录项目、兴趣、技术笔记和原创角色 Lyxii。'),stack:['Astro','Cloudflare Pages',t('Character design','角色设计')],isCurrent:true},
      {id:'NODE-02',host:'lyxii.space',url:'https://lyxii.space',role:t('AI-Created Projects','纯 AI 创作站点'),badge:'AI LAB',status:t('VERCEL DEPLOYED','Vercel 部署'),summary:t('A collection of sites, tools, tutorials and experiments created entirely with AI, deployed on Vercel.','由 AI 全程打造的网站、工具、教程和实验集中于此，使用 Vercel 部署。'),stack:['Vercel',t('AI-created','纯 AI 创作'),t('Experiments','实验')],isCurrent:false},
      {id:'NODE-03',host:'sulyhub.cn',url:'https://sulyhub.cn',role:t('Hand-Written Engineering','手写代码与工程实践'),badge:t('ENGINEERING','工程'),status:'RUST / AXUM',summary:t('My hand-written engineering work, including Rust SSR, embedded electronics, Linux and system design.','记录我自己编写的工程项目，包括 Rust SSR、嵌入式电子技术、Linux 和系统设计。'),stack:['Rust / Axum','Embedded C','Arch Linux'],isCurrent:false},
    ],
    projects:[
      {
        id:'PROJ-01',
        title:'Lyxii ADB',
        status:t('FLAGSHIP · LIVE AT ADB.LYXII.DEV','主力项目 · 已上线 ADB.LYXII.DEV'),
        desc:t(
          'A browser-based Android USB device manager powered by WebUSB and Tango ADB, with no backend, account, analytics or local bridge. Connects straight to the phone over USB with session-memory RSA debugging keys by default.',
          '基于 WebUSB 与 Tango ADB 打造的浏览器端 Android USB 管理工具，无后端、无账号、无遥测，也无需本地桥接程序。默认仅在会话内存中持有 RSA 调试密钥，通过数据线直连手机通信。',
        ),
        tutorial:t(
          'Covers read-only device overview and Raw Device Inspector, streaming file and folder transfer, APK/APKS/XAPK/APKM bundle installation, interactive PTY shell, Shizuku-compatible starters, and an auditable OEM telemetry package ruleset.',
          '涵盖只读设备概览与原始设备详情、流式文件与文件夹传输、APK/APKS/XAPK/APKM 分包安装、交互式 ADB 终端、Shizuku 兼容服务启动，以及基于精确包名规则库的可审计厂商组件管理。',
        ),
        stack:['TypeScript','React','WebUSB','Tango ADB','Web Streams','Material 3 Expressive'],
        wide:true,
        architecture:{
          src:lyxiiAdbArchitecture,
          alt:t('Lyxii ADB architecture: browser workspace modules, Tango ADB over WebUSB, WebCrypto RSA keys, and direct USB connection to Android adbd','Lyxii ADB 架构概览：浏览器功能模块、Tango ADB 与 WebUSB、WebCrypto RSA 密钥，通过 USB 直连 Android adbd'),
          caption:t('Browser-to-USB architecture · click to preview','浏览器直连架构 · 点击查看大图'),
        },
        links:[
          {url:'https://adb.lyxii.dev/',label:t('Open adb.lyxii.dev','打开 adb.lyxii.dev')},
          {url:'https://github.com/Sulytwelve/lyxii-adb',label:t('GitHub repository','GitHub 仓库')},
          {url:localPath('/notes/lyxii-adb',lang),label:t('Field note','阅读笔记')},
        ],
      },
      {
        id:'PROJ-02',
        title:t('LogWeave (织志)','LogWeave（织志）'),
        status:t('THESIS · PRIVATE REPOSITORY','毕业设计 · 私有仓库'),
        desc:t(
          'A full-stack system for collecting and analyzing logs from multiple nodes. The LogPipe backend engine ingests and processes logs, and the web console supports search and analysis. I plan to publish the source code after my thesis defense.',
          '织志是一套多节点日志采集与分析系统。LogPipe 后端引擎负责接入和处理日志，前端提供检索与分析。源码计划在毕业答辩后公开。',
        ),
        tutorial:t(
          'The public LogPipe tutorial walks you through building a runnable Rust logging backend from scratch in 20 chapters.',
          '公开的 LogPipe 教程共 20 章，从空目录开始手写一个可运行的 Rust 日志后端。',
        ),
        stack:['Rust','Next.js'],
        architecture:{
          src:logweaveArchitecture,
          alt:t('LogWeave architecture overview: agents, log processing, storage and web console','织志架构概览：采集端、日志处理、存储和 Web 控制台'),
          caption:t('Proposal architecture · click to preview','开题架构概览 · 点击查看大图'),
        },
        links:[
          {url:'https://logpipe-tutorial.lyxii.space/',label:t('Read the LogPipe tutorial','阅读 LogPipe 教程')},
          {url:'https://logpipe-tutorial.lyxii.space/about',label:t('About the tutorial','教程说明')},
        ],
      },
      {id:'PROJ-03',title:t('lily-nest (梨窝)','梨窝（lily-nest）'),status:t('WEB ENGINEERING','Web 工程'),desc:t('A Rust server-rendered site with lightweight API endpoints and a minimal request footprint.','基于 Rust 服务端渲染搭建的站点，提供轻量 API，注重减少页面请求。'),stack:['Rust','Axum','SSR'],architecture:{
        src:lilyNestArchitecture,
        alt:t('Lily Nest request flow: Axum serves rendered HTML, JSON endpoints and static assets','梨窝请求流程：Axum 提供服务端渲染的 HTML、JSON 接口和静态资源'),
        caption:t('Request flow · click to preview','请求流程 · 点击查看大图'),
      },links:[{url:'https://sulyhub.cn',label:t('Engineering site','工程站点')}]},
      {
        id:'PROJ-04',
        title:t('Hardware Engineer','硬件工程师'),
        status:t('FULL-TIME · SEP 2024–APR 2025','全职 · 2024.09–2025.04'),
        desc:t(
          'I developed 1S–7S battery protection boards at a small company in Shenzhen, from schematic design through production checks.',
          '在深圳一家十多人的小公司开发 1S–7S 电池保护板，从原理图做到量产核对。',
        ),
        workflow:[
          {title:t('Schematic','原理图'),detail:t('Select the BMS IC and supporting components','BMS IC 和外围元件选型')},
          {title:t('PCB layout','PCB 布局'),detail:t('Component placement and routing','元件布局与走线')},
          {title:t('Hand-built samples','手贴样品'),detail:t('Prototype, hand-solder and hand off to sales','打样、手工贴片，交给业务同事')},
          {title:t('Production checks','量产核对'),detail:t('BOM, SMT placement and assembly notes','BOM、贴片元件位置、装配注意事项')},
        ],
        stack:['BMS IC','PCB'],
        links:[],
      },
      {
        id:'PROJ-05',
        title:'RevenueLab',
        status:t('ONGOING PROJECT','持续维护'),
        desc:t(
          'My code-driven video workspace. I use it to take an idea from research and storyboards through scene previews, rendering and a final review. The public repository collects the workflows and templates I reuse across videos.',
          '我用代码制作视频的长期工作区，从选题、写剧本和分镜，到片段预览、渲染和成片检查。公开仓库收录我在不同作品里复用的流程和模板。',
        ),
        stack:['Code2Video', 'Remotion', 'FFmpeg'],
        wide:true,
        repositoryNote:t('This self-hosted repository is a public record of the source. Network access can be unreliable, and git clone may fail.','自建仓库仅作开源证明。站点连接不稳定，git clone 可能失败。'),
        links:[{url:'https://git.sulyhub.cn/Sulytwelve/RevenueLab',label:t('Source archive','源码存档')}],
      },
    ],
    interests:[
      {title:t('Hardware & systems','硬件与系统'),desc:t('I tinker with microcontrollers in C and enjoy building small Rust services and working with lightweight Linux setups.','平时用 C 折腾微控制器，也喜欢写小型 Rust 服务和用轻量 Linux 环境。')},
      {title:t('Audio & music','音乐与 Hi-Fi'),desc:t('I keep coming back to sana, melodic electronic music and City Pop. I listen with TANCHJIM KASIER earphones and a TANCHJIM SPACE PRO AT DAC/amp.','常听鎖那、旋律电子乐和 City Pop。现用 TANCHJIM KASIER 耳机与 SPACE PRO 雪之华耳放。')},
      {title:t('Original character & illustration','原创角色与插画'),desc:t('Lyxii is my visual identity: pink short hair, grey-purple eyes and plum-colored clothing with iridescent trim.','Lyxii 是我的视觉形象：粉色短发、灰紫色眼睛、深梅紫色衣服和镭射布料边缘。')},
    ],
    screenIntro:t('A few series and films I like, including Date A Live and Re:ZERO.','看过的一些作品，包括《约会大作战》和《Re:从零开始的异世界生活》。'),
    screenTitles:[
      t('Date A Live','约会大作战'),
      t('Re:ZERO − Starting Life in Another World','Re:从零开始的异世界生活'),
      kaguya,
      t('ULTRAMAN tokusatsu series','ULTRAMAN 系列特摄作品'),
    ],
    games:[
      {title:t('Maitetsu: Last Run!!','爱上火车 -Last Run!!-'),note:t('My favorite game story.','最喜欢的游戏剧情。')},
      {title:'Titanfall 2',note:t('My favorite game and the one I’ve played the longest.','最喜欢的游戏，也是玩得最久的一款。')},
      {title:t('Atelier series','炼金工房系列'),note:t(
        'Atelier Sophie 2 is my favorite in the series. I also own Atelier Resleriana: The Red Alchemist & the White Guardian.',
        '系列里最喜欢《苏菲的炼金工房 2》，也入手了《蕾斯莱莉娅娜的炼金工房》。',
      )},
      {title:'Minecraft'},
      {title:t('Fortnite','堡垒之夜（Fortnite）')},
      {title:'Metal Gear Rising: Revengeance',note:t('Favorite action game.','偏爱的动作游戏。')},
      {title:'Devil May Cry 5',note:t('Favorite action game.','偏爱的动作游戏。')},
    ],
    favoriteArtist:{
      name:'sana（鎖那）',
      description:t('More than ten of her tracks made my yearly listening chart.','年度收听榜里有十余首她的作品。'),
      stats:[
        {value:t('Top 0.05%','前 0.05%'),label:t('Fan percentile','死忠程度排名')},
        {value:t('#174','第 174 名'),label:t('Worldwide fan rank','全球粉丝排名')},
        {value:t('50+ hours','50+ 小时'),label:t('Listening time','累计收听')},
      ],
    },
    favoriteAlbum:{
      name:kaguya,
      listening:t('3,553 minutes listened','3,553 分钟'),
      url:'https://open.spotify.com/album/1L5PsRwxU9nXXVidj1Jc0T',
      tracks:[
        {name:'Remember',plays:142,url:'https://open.spotify.com/track/7rZ96JrxiZnbGGHFdUSav1'},
        {name:'Reply',plays:120,url:'https://open.spotify.com/track/4IlGjYs0OWzKSSvSIVonbv'},
        {name:'Starry Sea',plays:96,url:'https://open.spotify.com/track/1cdYOCmpgVLzqI8GV1pjQZ'},
      ],
    },
    musicGenres:[
      {
        title:t('Japanese indie vocals','日系治愈与同人女声'),
        artists:'sana（鎖那） · HoneyWorks',
        mood:t('Airy vocals and gentle, finely drawn melodies.','清透、有空气感的声线，旋律细腻轻柔。'),
        tracks:['kurakuratta', 'babyhalo', "KISSIN' CLAW", 'tell tell u', 'sparkle', 'CAPSULE', 'tutu', 'bibouroku', 'mimicry', 'kanojo wa tabinideru', 'ookami to shojo', 'Good-bye, Ms. Floral Thief', 'KAWAIKU NARITAI'],
      },
      {
        title:t('Electronic, house & future bass','电音、House 与 Future Bass'),
        artists:'Avicii · Daft Punk · Martin Garrix · Marshmello · Snail’s House · Noisestorm',
        mood:t('Strong grooves, catchy melodies and bright synth textures.','喜欢强律动、抓耳的旋律和明亮的合成器音色。'),
        tracks:['Without You', 'Heaven', 'Waiting For Love', 'Get Lucky', 'Harder, Better, Faster, Stronger', 'Scared to Be Lonely', 'Happier', 'Crab Rave', 'Seasons', 'One More Last Time', 'Hot Milk', 'Pixel Galaxy'],
      },
      {
        title:t('1980s City Pop','80 年代 City Pop'),
        artists:t('Hitomi Tohyama · Miki Matsubara · Mariya Takeuchi','当山ひとみ · 松原美纪 · 竹内玛莉亚'),
        mood:t('Late-night city atmosphere, slap bass, electric piano and long instrumental outros.','喜欢都市夜游的氛围、Slap Bass、电钢琴和很长的器乐尾奏。'),
        tracks:['Cathy (2021 Remaster)', 'Mayonaka no Door ~ stay with me', 'Plastic Love'],
      },
      {
        title:t('Synth-pop & pop','现代 Synth-Pop 与欧美流行'),
        artists:'The Weeknd · Katy Perry · Justin Bieber · Bebe Rexha · d4vd · Doja Cat',
        mood:t('Late-night synths, flowing bass lines and crisp rhythms.','夜色感的合成器铺底、流动的低音线和利落的节奏。'),
        tracks:['Starboy', 'The Hills', 'Die For You', 'California Gurls', 'What Do You Mean?', 'Ferrari', 'Feel It', 'Doja Cat — Kiss Me More (feat. SZA), Say So'],
      },
      {
        title:t('Japanese electronic, Vocaloid & rock','日系电子、V 家与乐队摇滚'),
        artists:'Giga · iyowa · EmoCosine · 結束バンド · King Gnu · 魚韻 · nonoc',
        mood:t('Dense arrangements, rhythm-game beats and fast, clean rock.','喜欢高密度编曲、音游感的电子节拍和干净利落的疾走感摇滚。'),
        tracks:['CH4NGE', 'kyu-kurarin', 'MAGENTA POTION', 'ギターと孤独と蒼い惑星', 'AIZO', '多分、風。', 'Believe in you'],
      },
      {
        title:t('Game & screen soundtracks','游戏与影视原声'),
        artists:t('mabanua · Go Sakabe · Casey Edwards · Hans Zimmer · Nor · Monster Siren Records · Dan Salvato','mabanua · Go Sakabe · Casey Edwards · Hans Zimmer · Nor · 塞壬唱片 · Dan Salvato'),
        mood:t('Music with a sense of momentum, including instrumentals.','喜欢能推动画面、拉起情绪的原声，也常听纯器乐。'),
        tracks:['Bury the Light', 'Devil Trigger', t('F1 (film score by Hans Zimmer)','《F1》电影配乐（Hans Zimmer）'), 'Midnight Trip', 'Usagi Flap', 'Misty Memory (Night Version)', 'Your Reality'],
      },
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
      row(t('CREATOR','创作者'),SITE.author),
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


