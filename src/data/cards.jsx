const cards = [
  // 轻量工具分类
  {
    id: 1,
    category: '轻量工具',
    title: 'HelloWindows',
    description: 'Windows 系统必备站',
    url: 'https://www.hellowindows.cn',
    icon: <img src="/icons/轻量工具/hellowindows.svg" alt="HelloWindows" />
  },
  {
    id: 2,
    category: '轻量工具',
    title: '123 查',
    description: '网络计算器',
    url: 'https://www.123cha.com',
    icon: <img src="/icons/轻量工具/123cha.svg" alt="123 查" />
  },
  {
    id: 3,
    category: '轻量工具',
    title: 'tabExtend',
    description: '浏览器标签页管理',
    url: 'https://tabextend.com',
    icon: <img src="/icons/轻量工具/tabextend.svg" alt="tabExtend" />
  },
  {
    id: 4,
    category: '轻量工具',
    title: 'Shortcuts',
    description: '设计、开发、生产力快捷键速查',
    url: 'https://shortcuts.design',
    icon: <img src="/icons/轻量工具/shortcuts.svg" alt="Shortcuts" />
  },
  {
    id: 5,
    category: '轻量工具',
    title: 'Uxmap',
    description: '自定义导航工具',
    url: 'https://uxmap.io',
    icon: <img src="/icons/轻量工具/uxmap.svg" alt="Uxmap" />
  },
  {
    id: 6,
    category: '轻量工具',
    title: 'Raindrop',
    description: '浏览器书签管理插件',
    url: 'https://raindrop.io',
    icon: <img src="/icons/轻量工具/raindrop.svg" alt="Raindrop" />
  },
  {
    id: 7,
    category: '轻量工具',
    title: '中国专利公布公告',
    description: '专利查询',
    url: 'http://epub.cnipa.gov.cn/',
    icon: <img src="/icons/轻量工具/patent.svg" alt="专利" />
  },
  {
    id: 8,
    category: '轻量工具',
    title: 'FotoForensics',
    description: '检测照片是否被 PS 过',
    url: 'https://fotoforensics.com',
    icon: <img src="/icons/轻量工具/fotoforensics.svg" alt="FotoForensics" />
  },
  {
    id: 9,
    category: '轻量工具',
    title: '395 公估',
    description: '制作各种电子公章',
    url: 'https://www.395tool.com',
    icon: <img src="/icons/轻量工具/395.svg" alt="395 公估" />
  },
  {
    id: 10,
    category: '轻量工具',
    title: 'SVG Gobbler',
    description: '粘贴网址复制其页面 SVG',
    url: 'https://svggobbler.com',
    icon: <img src="/icons/轻量工具/svggobbler.svg" alt="SVG Gobbler" />
  },
  {
    id: 11,
    category: '轻量工具',
    title: '即时工具',
    description: '实用网站在线工具集',
    url: 'https://www.100tool.com',
    icon: <img src="/icons/轻量工具/jishi.svg" alt="即时工具" />
  },
  {
    id: 12,
    category: '轻量工具',
    title: '百度识图',
    description: '百度以图搜图',
    url: 'https://graph.baidu.com',
    icon: <img src="/icons/轻量工具/baidu.svg" alt="百度识图" />
  },
  {
    id: 13,
    category: '轻量工具',
    title: 'React Bubble UI',
    description: '打造气泡式菜单',
    url: 'https://react-bubble-ui.com',
    icon: <img src="/icons/轻量工具/react.svg" alt="React" />
  },
  {
    id: 14,
    category: '轻量工具',
    title: 'Web Clipper',
    description: '网页剪藏必备工具',
    url: 'https://www.webclipper.io',
    icon: <img src="/icons/轻量工具/clipper.svg" alt="Web Clipper" />
  },
  {
    id: 15,
    category: '轻量工具',
    title: 'SYMBL (◕‿◕)',
    description: '文本翻译、Unicode 大全、字符生成器',
    url: 'https://symbl.cc/en/',
    icon: <img src="/icons/轻量工具/symbl.svg" alt="SYMBL" />
  },
  {
    id: 16,
    category: '轻量工具',
    title: 'Really Good Emails',
    description: 'Email 邮件模板参考',
    url: 'https://reallygoodemails.com',
    icon: <img src="/icons/轻量工具/email.svg" alt="Email" />
  },
  {
    id: 17,
    category: '轻量工具',
    title: 'Inboxflows',
    description: 'HTML 邮件模板参考',
    url: 'https://inboxflows.com',
    icon: <img src="/icons/轻量工具/inbox.svg" alt="Inbox" />
  },
  {
    id: 18,
    category: '轻量工具',
    title: 'Pintree',
    description: '浏览器书签变网站',
    url: 'https://pintree.io',
    icon: <img src="/icons/轻量工具/star.svg" alt="Star" />
  },
  {
    id: 19,
    category: '轻量工具',
    title: '比特虫',
    description: '制作 favicon',
    url: 'https://www.bitbug.net',
    icon: <img src="/icons/轻量工具/bug.svg" alt="Bug" />
  },
  {
    id: 20,
    category: '轻量工具',
    title: 'TimeCat',
    description: '在浏览器中复制类似视频帧',
    url: 'https://timecat.xyz',
    icon: <img src="/icons/轻量工具/timecat.svg" alt="TimeCat" />
  },
  {
    id: 21,
    category: '轻量工具',
    title: '表格转换',
    description: '在线表格转 Markdown 工具',
    url: 'https://tableconvert.com',
    icon: <img src="/icons/轻量工具/table.svg" alt="Table" />
  },
  {
    id: 22,
    category: '轻量工具',
    title: 'Favicon Generator',
    description: '制作 favicon',
    url: 'https://favicon.io',
    icon: <img src="/icons/轻量工具/favicon.svg" alt="Favicon" />
  },
  {
    id: 23,
    category: '轻量工具',
    title: 'Favicon Grabber',
    description: '输入网站获取 favicon',
    url: 'https://favicongrabber.com',
    icon: <img src="/icons/轻量工具/grabber.svg" alt="Grabber" />
  },
  {
    id: 24,
    category: '轻量工具',
    title: '深言达意',
    description: '找词找句',
    url: 'https://www.shenyan.io',
    icon: <img src="/icons/轻量工具/chat.svg" alt="Chat" />
  },
  {
    id: 25,
    category: '轻量工具',
    title: 'YouMeMark',
    description: '快速制作各种标记',
    url: 'https://www.youmemark.com',
    icon: <img src="/icons/轻量工具/bookmark.svg" alt="Bookmark" />
  },
  {
    id: 26,
    category: '轻量工具',
    title: 'SVG Factory',
    description: '批量 svg 优化',
    url: 'https://svgfactory.io',
    icon: <img src="/icons/轻量工具/factory.svg" alt="Factory" />
  },
  {
    id: 27,
    category: '轻量工具',
    title: 'IconKitchen',
    description: '快速制作各平台 icon',
    url: 'https://icon.kitchen',
    icon: <img src="/icons/轻量工具/kitchen.svg" alt="Kitchen" />
  },
  {
    id: 28,
    category: '轻量工具',
    title: 'ITab',
    description: '浏览器标签管理',
    url: 'https://itab.link',
    icon: <img src="/icons/轻量工具/itab.svg" alt="ITab" />
  },
  {
    id: 29,
    category: '轻量工具',
    title: 'time.fyi',
    description: '在线时区工具',
    url: 'https://time.fyi',
    icon: <img src="/icons/轻量工具/time.svg" alt="Time" />
  },
  {
    id: 30,
    category: '轻量工具',
    title: 'Time zone converter',
    description: '时区转换器',
    url: 'https://www.timeanddate.com/worldclock/converter.html',
    icon: <img src="/icons/轻量工具/zone.svg" alt="Zone" />
  },
  {
    id: 31,
    category: '轻量工具',
    title: '世界时钟',
    description: '世界时间',
    url: 'https://www.timeanddate.com/worldclock/',
    icon: <img src="/icons/轻量工具/clock.svg" alt="Clock" />
  },
  {
    id: 32,
    category: '轻量工具',
    title: 'Linktree',
    description: '构建多链接聚合工具',
    url: 'https://linktr.ee',
    icon: <img src="/icons/轻量工具/link.svg" alt="Link" />
  },
  {
    id: 33,
    category: '轻量工具',
    title: 'WebBites',
    description: '书签、截图工具',
    url: 'https://webbites.io',
    icon: <img src="/icons/轻量工具/bites.svg" alt="Bites" />
  },
  {
    id: 34,
    category: '轻量工具',
    title: 'Caps To Lowercase',
    description: '转工具大全',
    url: 'https://www.capsitolowercase.com',
    icon: <img src="/icons/轻量工具/text.svg" alt="Text" />
  },
  {
    id: 35,
    category: '轻量工具',
    title: 'DispoEmail',
    description: '临时邮箱',
    url: 'https://dispo.email',
    icon: <img src="/icons/轻量工具/dispo.svg" alt="Dispo" />
  },
  {
    id: 36,
    category: '轻量工具',
    title: 'Linknote',
    description: '藏书标签管理工具',
    url: 'https://linknote.io',
    icon: <img src="/icons/轻量工具/note.svg" alt="Note" />
  },
  // 音视图文分类
  {
    id: 37,
    category: '音视图文',
    title: 'TinyPNG',
    description: '图片压缩神器',
    url: 'https://tinypng.com',
    icon: <img src="/icons/音视图文/tinypng.svg" alt="TinyPNG" />
  },
  {
    id: 38,
    category: '音视图文',
    title: 'UniConverter',
    description: '视频转换工具',
    url: 'https://www.wondershare.com/uni converter',
    icon: <img src="/icons/音视图文/uniconverter.svg" alt="UniConverter" />
  },
  {
    id: 39,
    category: '音视图文',
    title: 'CloudConvert',
    description: '在线格式转换',
    url: 'https://cloudconvert.com',
    icon: <img src="/icons/音视图文/cloudconvert.svg" alt="CloudConvert" />
  },
  {
    id: 40,
    category: '音视图文',
    title: 'Isparta',
    description: '图像 APNG, WebP 格式',
    url: 'https://isparta.github.io',
    icon: <img src="/icons/音视图文/isparta.svg" alt="Isparta" />
  },
  {
    id: 41,
    category: '音视图文',
    title: 'Gifski',
    description: '视频转 GIF 工具',
    url: 'https://gif.ski',
    icon: <img src="/icons/音视图文/gifski.svg" alt="Gifski" />
  },
  {
    id: 42,
    category: '音视图文',
    title: 'LICECap',
    description: 'Gif 录制软件',
    url: 'https://www.cockos.com/licecap',
    icon: <img src="/icons/音视图文/licecap.svg" alt="LICECap" />
  },
  {
    id: 43,
    category: '音视图文',
    title: 'Screen Studio',
    description: 'macOS 录屏工具',
    url: 'https://screenstudio.app',
    icon: <img src="/icons/音视图文/screenstudio.svg" alt="Screen Studio" />
  },
  {
    id: 44,
    category: '音视图文',
    title: 'PhotoBulk',
    description: 'Mac 上的图像批量编辑器',
    url: 'https://photo-bulk.com',
    icon: <img src="/icons/音视图文/photobulk.svg" alt="PhotoBulk" />
  },
  {
    id: 45,
    category: '音视图文',
    title: 'Polarr',
    description: '为摄影师设计的详细工具',
    url: 'https://polarr.co',
    icon: <img src="/icons/音视图文/polarr.svg" alt="Polarr" />
  },
  {
    id: 46,
    category: '音视图文',
    title: 'Filter Forge',
    description: '滤镜、纹理和效果',
    url: 'https://filterforge.com',
    icon: <img src="/icons/音视图文/filterforge.svg" alt="Filter Forge" />
  },
  {
    id: 47,
    category: '音视图文',
    title: 'Permute',
    description: '音视频图像格式转换',
    url: 'https://software.charliemonroe.net/permute',
    icon: <img src="/icons/音视图文/permute.svg" alt="Permute" />
  },
  {
    id: 48,
    category: '音视图文',
    title: 'Edit - Photo',
    description: '在线图片处理',
    url: 'https://www.edit-photo.com',
    icon: <img src="/icons/音视图文/editphoto.svg" alt="Edit - Photo" />
  },
  {
    id: 49,
    category: '音视图文',
    title: 'Cleanup.pictures',
    description: '在线去雾',
    url: 'https://cleanup.pictures',
    icon: <img src="/icons/音视图文/cleanup.svg" alt="Cleanup.pictures" />
  },
  {
    id: 50,
    category: '音视图文',
    title: 'Pixian AI',
    description: '在线去雾',
    url: 'https://pixian.ai',
    icon: <img src="/icons/音视图文/pixian.svg" alt="Pixian AI" />
  },
  {
    id: 51,
    category: '音视图文',
    title: 'Remove BG',
    description: '在线去雾',
    url: 'https://www.remove.bg',
    icon: <img src="/icons/音视图文/removebg.svg" alt="Remove BG" />
  },
  {
    id: 52,
    category: '音视图文',
    title: '优图',
    description: '在线图片处理',
    url: 'https://vision.qq.com',
    icon: <img src="/icons/音视图文/youtu.svg" alt="优图" />
  },
  {
    id: 53,
    category: '音视图文',
    title: 'ImageOptim',
    description: '图片压缩软件',
    url: 'https://imageoptim.com',
    icon: <img src="/icons/音视图文/imageoptim.svg" alt="ImageOptim" />
  },
  {
    id: 54,
    category: '音视图文',
    title: 'All To All',
    description: 'PDF 转稿',
    url: 'https://www.alltoall.net',
    icon: <img src="/icons/音视图文/alltoall.svg" alt="All To All" />
  },
  {
    id: 55,
    category: '音视图文',
    title: 'Smallpdf',
    description: 'PDF 编辑',
    url: 'https://smallpdf.com',
    icon: <img src="/icons/音视图文/smallpdf.svg" alt="Smallpdf" />
  },
  {
    id: 56,
    category: '音视图文',
    title: 'Docsmail',
    description: 'PDF 编辑',
    url: 'https://www.docsie.io',
    icon: <img src="/icons/音视图文/docsie.svg" alt="Docsmail" />
  },
  {
    id: 57,
    category: '音视图文',
    title: 'PDF 24 Tools',
    description: 'PDF 压缩',
    url: 'https://tools.pdf24.org',
    icon: <img src="/icons/音视图文/pdf24.svg" alt="PDF 24 Tools" />
  },
  {
    id: 58,
    category: '音视图文',
    title: 'HandBrake',
    description: '视频压缩',
    url: 'https://handbrake.fr',
    icon: <img src="/icons/音视图文/handbrake.svg" alt="HandBrake" />
  },
  {
    id: 59,
    category: '音视图文',
    title: 'Exif',
    description: 'gif 在线编辑',
    url: 'https://exif.tools',
    icon: <img src="/icons/音视图文/exif.svg" alt="Exif" />
  },
  {
    id: 60,
    category: '音视图文',
    title: 'imagesTool',
    description: '免费图像格式文件处理',
    url: 'https://www.imagestool.com',
    icon: <img src="/icons/音视图文/imagestool.svg" alt="imagesTool" />
  },
  {
    id: 61,
    category: '音视图文',
    title: 'HandyTool',
    description: '实用工具，随取可用',
    url: 'https://www.handytools.app',
    icon: <img src="/icons/音视图文/handytool.svg" alt="HandyTool" />
  },
  {
    id: 62,
    category: '音视图文',
    title: 'Vector Magic',
    description: '位图转矢量图',
    url: 'https://vectormagic.com',
    icon: <img src="/icons/音视图文/vectormagic.svg" alt="Vector Magic" />
  },

  // 设计系统分类
  {
    id: 288,
    category: '设计系统',
    title: 'Tailwind CSS',
    description: '双端适配框架',
    url: 'https://tailwindcss.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#38B2AC', borderRadius: '4px', color: 'white' }}>TW</div>
  },
  {
    id: 289,
    category: '设计系统',
    title: 'Chakra UI',
    description: '开源组件库',
    url: 'https://chakra-ui.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#319795', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 290,
    category: '设计系统',
    title: 'Material Design',
    description: '谷歌设计指南',
    url: 'https://material.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 291,
    category: '设计系统',
    title: 'Ant Design',
    description: '阿里设计系统',
    url: 'https://ant.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1890FF', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 292,
    category: '设计系统',
    title: 'Element UI',
    description: 'Vue 组件库',
    url: 'https://element.eleme.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#409EFF', borderRadius: '4px', color: 'white' }}>E</div>
  },
  {
    id: 293,
    category: '设计系统',
    title: 'Bootstrap',
    description: '前端框架',
    url: 'https://getbootstrap.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#7952B3', borderRadius: '4px', color: 'white' }}>B</div>
  },
  {
    id: 294,
    category: '设计系统',
    title: 'Semantic UI',
    description: '语义化 UI 框架',
    url: 'https://semantic-ui.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#35BDB2', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 295,
    category: '设计系统',
    title: 'Bulma',
    description: '现代 CSS 框架',
    url: 'https://bulma.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00D1B2', borderRadius: '4px', color: 'white' }}>B</div>
  },
  {
    id: 296,
    category: '设计系统',
    title: 'Foundation',
    description: '响应式前端框架',
    url: 'https://get.foundation',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E36817', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 297,
    category: '设计系统',
    title: 'Material-UI',
    description: 'React 组件库',
    url: 'https://mui.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#007FFF', borderRadius: '4px', color: 'white' }}>MUI</div>
  },
  {
    id: 298,
    category: '设计系统',
    title: 'Primer',
    description: 'GitHub 设计系统',
    url: 'https://primer.style',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#24292F', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 299,
    category: '设计系统',
    title: 'Carbon Design System',
    description: 'IBM 设计系统',
    url: 'https://www.carbondesignsystem.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0F62FE', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 300,
    category: '设计系统',
    title: 'Fluent Design System',
    description: '微软设计系统',
    url: 'https://developer.microsoft.com/en-us/fluent',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0078D4', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 301,
    category: '设计系统',
    title: 'Atlassian Design System',
    description: 'Atlassian 设计系统',
    url: 'https://atlassian.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0052CC', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 302,
    category: '设计系统',
    title: 'Shopify Polaris',
    description: 'Shopify 设计系统',
    url: 'https://polaris.shopify.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#5C6AC4', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 303,
    category: '设计系统',
    title: 'Salesforce Lightning Design System',
    description: 'Salesforce 设计系统',
    url: 'https://www.lightningdesignsystem.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00A1E0', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 304,
    category: '设计系统',
    title: 'Adobe Spectrum',
    description: 'Adobe 设计系统',
    url: 'https://spectrum.adobe.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF3366', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 305,
    category: '设计系统',
    title: 'Apple Human Interface Guidelines',
    description: 'Apple 设计指南',
    url: 'https://developer.apple.com/design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#007AFF', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 306,
    category: '设计系统',
    title: 'Paradigm',
    description: 'Mail.ru 设计设计系统',
    url: 'https://paradigm.mail.ru',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 307,
    category: '设计系统',
    title: 'Cookbook',
    description: 'Yelp 设计系统',
    url: 'https://www.yelp.com/design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 308,
    category: '设计系统',
    title: 'Clarity Design System',
    description: 'VMware 设计系统',
    url: 'https://clarity.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>CDS</div>
  },
  {
    id: 309,
    category: '设计系统',
    title: 'Bitcoin Design',
    description: '比特币设计系统',
    url: 'https://bitcoin.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F7931A', borderRadius: '4px', color: 'white' }}>BTC</div>
  },
  {
    id: 310,
    category: '设计系统',
    title: 'Brand Home',
    description: 'Frontify 设计系统',
    url: 'https://brand.home',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>BH</div>
  },
  {
    id: 311,
    category: '设计系统',
    title: 'Duolingo Brand Guidelines',
    description: 'Duolingo 品牌指南',
    url: 'https://www.duolingo.com/brand',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#58CC02', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 312,
    category: '设计系统',
    title: 'Area17',
    description: 'Pixel School 设计指南',
    url: 'https://area17.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333', borderRadius: '4px', color: 'white' }}>A/</div>
  },
  {
    id: 313,
    category: '设计系统',
    title: 'Nord',
    description: 'Nordhealth 内部设计系统',
    url: 'https://nordhealth.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#5E81AC', borderRadius: '4px', color: 'white' }}>N</div>
  },
  {
    id: 314,
    category: '设计系统',
    title: 'Goldman Sachs',
    description: '高盛产品设计系统',
    url: 'https://design.gs.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1A1A1A', borderRadius: '4px', color: 'white' }}>GS</div>
  },
  {
    id: 315,
    category: '设计系统',
    title: 'Fiori',
    description: 'SAP 设计指南',
    url: 'https://experience.sap.com/fiori',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0070F3', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 316,
    category: '设计系统',
    title: 'Canvas',
    description: 'Workday 设计系统',
    url: 'https://canvas.workday.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00B8D9', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 317,
    category: '设计系统',
    title: 'Vercel Design',
    description: 'Vercel 设计系统',
    url: 'https://vercel.com/design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000', borderRadius: '4px', color: 'white' }}>V</div>
  },
  {
    id: 318,
    category: '设计系统',
    title: 'Evergreen',
    description: 'Segment 设计系统',
    url: 'https://evergreen.segment.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00C7B7', borderRadius: '4px', color: 'white' }}>E</div>
  },
  {
    id: 319,
    category: '设计系统',
    title: 'Wise Design',
    description: 'Wise 设计系统',
    url: 'https://wise.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#50E3C2', borderRadius: '4px', color: 'white' }}>W</div>
  },
  {
    id: 320,
    category: '设计系统',
    title: 'Nokia Pure',
    description: '诺基亚设计系统',
    url: 'https://www.nokia.com/design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1E3A8A', borderRadius: '4px', color: 'white' }}>N</div>
  },
  {
    id: 321,
    category: '设计系统',
    title: 'Untitled UI',
    description: '最受欢迎的设计组件库',
    url: 'https://www.untitledui.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#6366F1', borderRadius: '4px', color: 'white' }}>UU</div>
  },
  {
    id: 322,
    category: '设计系统',
    title: 'Xconsole',
    description: '阿里云设计系统',
    url: 'https://xconsole.aliyun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>X</div>
  },
  {
    id: 323,
    category: '设计系统',
    title: 'ProComponents',
    description: 'AntDesign 内置组件库',
    url: 'https://procomponents.ant.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1890FF', borderRadius: '4px', color: 'white' }}>PC</div>
  },
  {
    id: 324,
    category: '设计系统',
    title: 'B-Design',
    description: '阿里系 B 端设计系统',
    url: 'https://b.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1890FF', borderRadius: '4px', color: 'white' }}>B</div>
  },
  {
    id: 325,
    category: '设计系统',
    title: 'Alipay Design',
    description: '支付宝设计',
    url: 'https://ant.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1677FF', borderRadius: '4px', color: 'white' }}>AP</div>
  },
  {
    id: 326,
    category: '设计系统',
    title: 'WeDesign',
    description: '微信设计指南',
    url: 'https://we.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#07C160', borderRadius: '4px', color: 'white' }}>W</div>
  },
  {
    id: 327,
    category: '设计系统',
    title: 'HiUI Design',
    description: '小米内部设计系统',
    url: 'https://hiui-design.github.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6700', borderRadius: '4px', color: 'white' }}>H</div>
  },
  {
    id: 328,
    category: '设计系统',
    title: 'Zan Design',
    description: '有赞设计系统',
    url: 'https://zanui.github.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E94343', borderRadius: '4px', color: 'white' }}>Z</div>
  },
  {
    id: 329,
    category: '设计系统',
    title: 'Clarity Design',
    description: 'TrendMicro 设计指南',
    url: 'https://clarity.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>CD</div>
  },
  {
    id: 330,
    category: '设计系统',
    title: 'Element Plus',
    description: '基于 Vue3 组件库',
    url: 'https://element-plus.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#409EFF', borderRadius: '4px', color: 'white' }}>EP</div>
  },
  {
    id: 331,
    category: '设计系统',
    title: '飞书设计框架',
    description: '飞书设计框架',
    url: 'https://bytedance.larkoffice.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#007AFF', borderRadius: '4px', color: 'white' }}>飞</div>
  },
  {
    id: 332,
    category: '设计系统',
    title: 'App Store Connect',
    description: 'App Store 帮助指南',
    url: 'https://developer.apple.com/app-store-connect',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#007AFF', borderRadius: '4px', color: 'white' }}>AS</div>
  },
  {
    id: 333,
    category: '设计系统',
    title: 'Sami',
    description: '抖音中台解决方案',
    url: 'https://sami.bytedance.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 334,
    category: '设计系统',
    title: 'Arco',
    description: '字节 Arco 开源设计系统',
    url: 'https://arco.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#61DAFB', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 335,
    category: '设计系统',
    title: 'TDesign',
    description: '腾讯企业级设计系统',
    url: 'https://tdesign.tencent.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0052D9', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 336,
    category: '设计系统',
    title: 'Matrix',
    description: '58 全链路设计系统',
    url: 'https://matrix.58.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 337,
    category: '设计系统',
    title: 'Ke.Design',
    description: '贝壳设计系统',
    url: 'https://ke.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4A6CF7', borderRadius: '4px', color: 'white' }}>K</div>
  },
  {
    id: 338,
    category: '设计系统',
    title: 'KDesign',
    description: '金山设计系统',
    url: 'https://kdesign.kingsoft.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>KD</div>
  },
  {
    id: 339,
    category: '设计系统',
    title: 'LEGAO Design',
    description: '京东生态设计团队出品',
    url: 'https://legao.jd.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E2231A', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 340,
    category: '设计系统',
    title: 'Saljo George',
    description: '设计系统合集',
    url: 'https://saljogeorge.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1DA1F2', borderRadius: '4px', color: 'white' }}>SG</div>
  },
  {
    id: 341,
    category: '设计系统',
    title: 'Component Gallery',
    description: '设计系统、组件欣赏宝库',
    url: 'https://component.gallery',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>CG</div>
  },
  {
    id: 342,
    category: '设计系统',
    title: 'The Design System Guide',
    description: '如何构建设计系统',
    url: 'https://designsystem.guide',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>DSG</div>
  },
  {
    id: 343,
    category: '设计系统',
    title: 'HyperTheme',
    description: '主题生成器',
    url: 'https://hypertheme.dev',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#6366F1', borderRadius: '4px', color: 'white' }}>HT</div>
  },
  {
    id: 344,
    category: '设计系统',
    title: 'Radix UI',
    description: '开源组件库',
    url: 'https://radix-ui.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#111', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 345,
    category: '设计系统',
    title: 'shadcn/ui',
    description: '基于 Tailwind CSS 组件库',
    url: 'https://ui.shadcn.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#111', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 346,
    category: '设计系统',
    title: 'Spectrum',
    description: 'Adobe 设计指南',
    url: 'https://spectrum.adobe.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF3366', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 347,
    category: '设计系统',
    title: 'Human Interface Guidelines',
    description: 'Apple 设计指南',
    url: 'https://developer.apple.com/design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#007AFF', borderRadius: '4px', color: 'white' }}>HIG</div>
  },
  {
    id: 348,
    category: '设计系统',
    title: 'Material Design 中文版',
    description: '谷歌设计指南中文版',
    url: 'https://material.io/design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>MD</div>
  },
  {
    id: 349,
    category: '设计系统',
    title: 'Fluent Design',
    description: '微软设计指南',
    url: 'https://developer.microsoft.com/en-us/fluent',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0078D4', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 350,
    category: '设计系统',
    title: 'Atlassian Design System',
    description: 'Atlassian 设计指南',
    url: 'https://atlassian.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0052CC', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 351,
    category: '设计系统',
    title: 'Garden',
    description: 'Zendesk 设计指南',
    url: 'https://garden.zendesk.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00A82D', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 352,
    category: '设计系统',
    title: 'HubSpot Canvas',
    description: 'HubSpot 设计指南',
    url: 'https://canvas.hubspot.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF7A59', borderRadius: '4px', color: 'white' }}>HC</div>
  },
  {
    id: 353,
    category: '设计系统',
    title: 'Polaris',
    description: 'Shopify 设计指南',
    url: 'https://polaris.shopify.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#5C6AC4', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 354,
    category: '设计系统',
    title: 'Carbon',
    description: 'IBM 设计指南',
    url: 'https://www.carbondesignsystem.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0F62FE', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 355,
    category: '设计系统',
    title: 'Primer Web',
    description: 'GitHub 设计指南',
    url: 'https://primer.style',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#24292F', borderRadius: '4px', color: 'white' }}>PW</div>
  },
  {
    id: 356,
    category: '设计系统',
    title: 'Pajamas Design System',
    description: 'GitLab 设计指南',
    url: 'https://design.gitlab.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FCA121', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 357,
    category: '设计系统',
    title: 'Pivotal UI',
    description: 'Pivotal 设计指南',
    url: 'https://styleguide.pivotal.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00B1E9', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 358,
    category: '设计系统',
    title: 'Service Manual',
    description: '英国政府设计指南',
    url: 'https://www.gov.uk/service-manual',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00703C', borderRadius: '4px', color: 'white' }}>SM</div>
  },
  {
    id: 359,
    category: '设计系统',
    title: 'USWDS',
    description: '美国政府设计系统',
    url: 'https://designsystem.digital.gov',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#212121', borderRadius: '4px', color: 'white' }}>US</div>
  },
  {
    id: 360,
    category: '设计系统',
    title: 'Marvel',
    description: 'Marvel 设计指南',
    url: 'https://marvelapp.com/styleguide',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF3366', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 361,
    category: '设计系统',
    title: 'Lyft Design',
    description: 'Lyft 设计指南',
    url: 'https://design.lyft.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF00BF', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 362,
    category: '设计系统',
    title: 'Radiant',
    description: 'ThoughtSpot 设计系统',
    url: 'https://radiant.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 363,
    category: '设计系统',
    title: 'Lightning Design System',
    description: 'Salesforce 设计指南',
    url: 'https://www.lightningdesignsystem.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00A1E0', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 364,
    category: '设计系统',
    title: 'Workbench',
    description: 'Gusto 旗下设计系统',
    url: 'https://workbench.gusto.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2ECC71', borderRadius: '4px', color: 'white' }}>W</div>
  },
  {
    id: 365,
    category: '设计系统',
    title: 'Gestalt',
    description: 'Pinterest 设计系统',
    url: 'https://gestalt.pinterest.systems',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E60023', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 366,
    category: '设计系统',
    title: 'Asana',
    description: 'Asana 设计系统',
    url: 'https://asana.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#276EF1', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 367,
    category: '设计系统',
    title: 'UDC DESIGN',
    description: '京东 UDC 出品',
    url: 'https://udc.jd.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E2231A', borderRadius: '4px', color: 'white' }}>UDC</div>
  },
  {
    id: 368,
    category: '设计系统',
    title: 'DevUI Design',
    description: '华为云 DevCloud 设计系统',
    url: 'https://devui.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1890FF', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 369,
    category: '设计系统',
    title: 'HDesign',
    description: '华为设计系统',
    url: 'https://hdesign.huawei.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B00', borderRadius: '4px', color: 'white' }}>H</div>
  },
  {
    id: 370,
    category: '设计系统',
    title: 'Tipper',
    description: '腾讯设计规范',
    url: 'https://tipper.qq.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#12B7F5', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 371,
    category: '设计系统',
    title: 'Ding Design',
    description: '钉钉设计系统',
    url: 'https://ding.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2F7CF6', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 372,
    category: '设计系统',
    title: 'CSD 规范',
    description: '腾讯云设计规范',
    url: 'https://csd.bytedance.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000', borderRadius: '4px', color: 'white' }}>CSD</div>
  },
  {
    id: 373,
    category: '设计系统',
    title: 'HarmonyOS 设计指南',
    description: '华为 HarmonyOS 设计指南',
    url: 'https://developer.huawei.com/consumer/cn/doc/design/HarmonyOS-Design-Guidelines',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B00', borderRadius: '4px', color: 'white' }}>HOS</div>
  },
  {
    id: 374,
    category: '设计系统',
    title: 'Alibaba Fusion Design',
    description: '中台设计系统',
    url: 'https://fusion.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>AF</div>
  },
  {
    id: 375,
    category: '设计系统',
    title: 'Quark Design',
    description: '无招前端组的组件库',
    url: 'https://quark-design.antgroup.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1890FF', borderRadius: '4px', color: 'white' }}>Q</div>
  },
  {
    id: 376,
    category: '设计系统',
    title: 'Naive UI',
    description: 'Vue 3 组件库',
    url: 'https://www.naiveui.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1677FF', borderRadius: '4px', color: 'white' }}>N</div>
  },
  {
    id: 377,
    category: '设计系统',
    title: 'View UI',
    description: '基于 Vue 的视图组件库',
    url: 'https://www.iviewui.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2D8CF0', borderRadius: '4px', color: 'white' }}>V</div>
  },
  {
    id: 378,
    category: '设计系统',
    title: 'Saas UI',
    description: 'SaaS 行业组件库',
    url: 'https://saas-ui.dev',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#6366F1', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 379,
    category: '设计系统',
    title: 'ttk',
    description: '阿里系营销后台活动组件库',
    url: 'https://ttk.alibaba.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>TTK</div>
  },
  {
    id: 380,
    category: '设计系统',
    title: 'AT UI',
    description: '动效体验实验室后台组件库',
    url: 'https://at-ui.github.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>AT</div>
  },
  {
    id: 381,
    category: '设计系统',
    title: 'Mand Mobile',
    description: '滴滴出行移动端组件库',
    url: 'https://didi.github.io/mand-mobile',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B00', borderRadius: '4px', color: 'white' }}>MM</div>
  },
  {
    id: 382,
    category: '设计系统',
    title: 'Taro UI',
    description: '京东凹凸实验室移动组件库',
    url: 'https://taro-ui.jd.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E2231A', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 383,
    category: '设计系统',
    title: 'MUI',
    description: '接近原生体验的移动端组件库',
    url: 'https://mui.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#007FFF', borderRadius: '4px', color: 'white' }}>MUI</div>
  },
  {
    id: 384,
    category: '设计系统',
    title: 'FrozenUI',
    description: '手机 QQ 设计规范',
    url: 'https://frozenui.github.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#12B7F5', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 385,
    category: '设计系统',
    title: '微信小程序',
    description: '微信小程序设计指南',
    url: 'https://developers.weixin.qq.com/miniprogram/design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#07C160', borderRadius: '4px', color: 'white' }}>微</div>
  },
  {
    id: 386,
    category: '设计系统',
    title: '百度小程序',
    description: '百度小程序设计指南',
    url: 'https://smartprogram.baidu.com/docs/develop/design/style/',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3178C6', borderRadius: '4px', color: 'white' }}>百</div>
  },
  {
    id: 387,
    category: '设计系统',
    title: '支付宝小程序',
    description: '支付宝小程序设计指南',
    url: 'https://opendocs.alipay.com/mini/design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1677FF', borderRadius: '4px', color: 'white' }}>支</div>
  },
  {
    id: 388,
    category: '设计系统',
    title: '字节小程序',
    description: '字节小程序设计指南',
    url: 'https://bytedance.larkoffice.com/wiki/wikcnrGH5Q8O6fEaBj8xV7tN1c',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000', borderRadius: '4px', color: 'white' }}>字</div>
  },
  {
    id: 389,
    category: '设计系统',
    title: '京东小程序',
    description: '京东小程序设计指南',
    url: 'https://mp.jd.com/design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E2231A', borderRadius: '4px', color: 'white' }}>京</div>
  },
  {
    id: 390,
    category: '设计系统',
    title: 'VUX',
    description: '一套 Vue 移动端组件库',
    url: 'https://vux.li',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>V</div>
  },
  {
    id: 391,
    category: '设计系统',
    title: 'IAR Design',
    description: 'IAR 产品设计',
    url: 'https://iar.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>IAR</div>
  },
  {
    id: 392,
    category: '设计系统',
    title: 'Design Systems Database',
    description: '设计系统集合',
    url: 'https://designsystems.directory',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333', borderRadius: '4px', color: 'white' }}>DSD</div>
  },
  {
    id: 393,
    category: '设计系统',
    title: 'Reshaped',
    description: '基础设计组件库',
    url: 'https://reshaped.so',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#6366F1', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 394,
    category: '设计系统',
    title: 'snowUI',
    description: '一套 Figma 组件库',
    url: 'https://snowui.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E0F7FA', borderRadius: '4px', color: '#006064' }}>S</div>
  },
  {
    id: 395,
    category: '设计系统',
    title: 'AlignUI',
    description: '不错的一套组件库',
    url: 'https://align-ui.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 396,
    category: '设计系统',
    title: 'Klein Design',
    description: '微盟设计系统',
    url: 'https://design.weimob.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1890FF', borderRadius: '4px', color: 'white' }}>K</div>
  },
  {
    id: 397,
    category: '设计系统',
    title: 'OpenTinyOS',
    description: '华为云设计系统',
    url: 'https://opentiny.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B00', borderRadius: '4px', color: 'white' }}>OT</div>
  },
  {
    id: 398,
    category: '设计系统',
    title: 'Fluent2',
    description: '微软设计系统 2.0',
    url: 'https://fluent2.microsoft.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0078D4', borderRadius: '4px', color: 'white' }}>F2</div>
  },
  {
    id: 399,
    category: '设计系统',
    title: 'DesignCode UI',
    description: '一套前端视觉组件库',
    url: 'https://designcode.io/ui',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#6C63FF', borderRadius: '4px', color: 'white' }}>DC</div>
  },
  {
    id: 400,
    category: '设计系统',
    title: 'Tpmtlex',
    description: 'Triplex 设计系统',
    url: 'https://tpmtlex.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 401,
    category: '设计系统',
    title: 'Preline UI',
    description: '一套免费组件库',
    url: 'https://preline.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3B82F6', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 402,
    category: '设计系统',
    title: 'Blank',
    description: '页面端不错的组件库',
    url: 'https://blank.page',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333', borderRadius: '4px', color: 'white' }}>B</div>
  },
  // 插画素材分类
  {
    id: 273,
    category: '插画素材',
    title: 'unDraw',
    description: '完全免费插画',
    url: 'https://undraw.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#6C63FF', borderRadius: '4px', color: 'white' }}>U</div>
  },
  {
    id: 274,
    category: '插画素材',
    title: 'Ouch',
    description: 'Icons8 资源',
    url: 'https://icons8.com/ouch',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFD166', borderRadius: '4px', color: '#333' }}>O</div>
  },
  {
    id: 275,
    category: '插画素材',
    title: 'Storyset',
    description: '可自定义插画',
    url: 'https://storyset.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 276,
    category: '插画素材',
    title: 'IRA Design',
    description: '可自定义颜色',
    url: 'https://iradesign.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>IRA</div>
  },
  {
    id: 277,
    category: '插画素材',
    title: 'ManyPixels',
    description: '每款都有变动插画',
    url: 'https://www.manypixels.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>MP</div>
  },
  {
    id: 278,
    category: '插画素材',
    title: 'Streamline',
    description: '许多风格的插画',
    url: 'https://streamlinehq.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>SL</div>
  },
  {
    id: 279,
    category: '插画素材',
    title: 'Humaaans',
    description: '可自由组合元素',
    url: 'https://www.humaaans.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>H</div>
  },
  {
    id: 280,
    category: '插画素材',
    title: '小布丁 插画',
    description: '免费线性插画',
    url: 'https://xiaobuding.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>布</div>
  },
  {
    id: 281,
    category: '插画素材',
    title: 'Icon Park',
    description: '字节跳动出品',
    url: 'https://iconpark.oceanengine.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>IP</div>
  },
  {
    id: 282,
    category: '插画素材',
    title: 'Sapiens',
    description: '优雅的线描插画',
    url: 'https://sapiens.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#34495E', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 283,
    category: '插画素材',
    title: 'Get Illustrations',
    description: '风格均衡',
    url: 'https://getillustrations.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1E88E5', borderRadius: '4px', color: 'white' }}>GI</div>
  },
  {
    id: 284,
    category: '插画素材',
    title: 'Overflow Design',
    description: 'Notion 风格插画',
    url: 'https://overflow.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2ECC71', borderRadius: '4px', color: 'white' }}>OD</div>
  },
  {
    id: 285,
    category: '插画素材',
    title: 'transhumans',
    description: '免费人物插画',
    url: 'https://transhumans.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>TH</div>
  },
  {
    id: 286,
    category: '插画素材',
    title: 'vectorCraft',
    description: '免费 svg 插画',
    url: 'https://vectorcraft.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>VC</div>
  },
  {
    id: 287,
    category: '插画素材',
    title: '小圆满',
    description: '在线线性插画',
    url: 'https://xiaoyuanman.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>圆</div>
  },
  // 图标资源分类
  {
    id: 244,
    category: '图标资源',
    title: 'IconFont',
    description: '阿里巴巴矢量图标库',
    url: 'https://www.iconfont.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>I</div>
  },
  {
    id: 245,
    category: '图标资源',
    title: 'Flaticon',
    description: '免费矢量图标库',
    url: 'https://www.flaticon.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00D166', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 246,
    category: '图标资源',
    title: 'Font Awesome',
    description: '开源图标库',
    url: 'https://fontawesome.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1881C2', borderRadius: '4px', color: 'white' }}>FA</div>
  },
  {
    id: 247,
    category: '图标资源',
    title: 'Material Icons',
    description: 'Google 官方图标库',
    url: 'https://fonts.google.com/icons',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4285F4', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 248,
    category: '图标资源',
    title: 'SVG Repo',
    description: '免费 SVG 图标库',
    url: 'https://www.svgrepo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>SVG</div>
  },
  {
    id: 249,
    category: '图标资源',
    title: 'Ionicons',
    description: '跨平台图标库',
    url: 'https://ionicons.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3880FF', borderRadius: '4px', color: 'white' }}>I</div>
  },
  {
    id: 250,
    category: '图标资源',
    title: 'Feather Icons',
    description: '轻量级图标库',
    url: 'https://feathericons.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#111111', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 251,
    category: '图标资源',
    title: 'Lucide Icons',
    description: '开源图标库',
    url: 'https://lucide.dev',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333333', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 252,
    category: '图标资源',
    title: 'Heroicons',
    description: 'Tailwind CSS 图标库',
    url: 'https://heroicons.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0EA5E9', borderRadius: '4px', color: 'white' }}>H</div>
  },
  {
    id: 253,
    category: '图标资源',
    title: 'Simple Icons',
    description: '品牌图标库',
    url: 'https://simpleicons.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#111111', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 254,
    category: '图标资源',
    title: 'Phosphor Icons',
    description: '现代图标库',
    url: 'https://phosphoricons.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3B82F6', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 255,
    category: '图标资源',
    title: 'Remix Icons',
    description: '开源图标库',
    url: 'https://remixicon.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3D464D', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 256,
    category: '图标资源',
    title: 'Bootstrap Icons',
    description: 'Bootstrap 官方图标库',
    url: 'https://icons.getbootstrap.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#7952B3', borderRadius: '4px', color: 'white' }}>BS</div>
  },
  {
    id: 257,
    category: '图标资源',
    title: 'Iconify',
    description: '图标聚合平台',
    url: 'https://iconify.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4A6CF7', borderRadius: '4px', color: 'white' }}>I</div>
  },
  {
    id: 258,
    category: '图标资源',
    title: 'Noun Project',
    description: '创意图标库',
    url: 'https://thenounproject.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000000', borderRadius: '4px', color: 'white' }}>N</div>
  },
  {
    id: 259,
    category: '图标资源',
    title: 'Iconoir',
    description: '开源图标库',
    url: 'https://iconoir.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333333', borderRadius: '4px', color: 'white' }}>I</div>
  },
  {
    id: 260,
    category: '图标资源',
    title: 'Tabler Icons',
    description: '开源图标库',
    url: 'https://tablericons.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#212529', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 261,
    category: '图标资源',
    title: 'Line Awesome',
    description: '线性图标库',
    url: 'https://icons8.com/line-awesome',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#555555', borderRadius: '4px', color: 'white' }}>LA</div>
  },
  {
    id: 262,
    category: '图标资源',
    title: 'Zondicons',
    description: '开源图标库',
    url: 'https://www.zondicons.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333333', borderRadius: '4px', color: 'white' }}>Z</div>
  },
  {
    id: 263,
    category: '图标资源',
    title: 'Eva Icons',
    description: '现代图标库',
    url: 'https://akveo.github.io/eva-icons',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00C48C', borderRadius: '4px', color: 'white' }}>E</div>
  },
  {
    id: 264,
    category: '图标资源',
    title: 'Octicons',
    description: 'GitHub 官方图标库',
    url: 'https://primer.style/octicons',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#24292F', borderRadius: '4px', color: 'white' }}>O</div>
  },
  {
    id: 265,
    category: '图标资源',
    title: 'Glyphicons',
    description: '矢量图标库',
    url: 'https://www.glyphicons.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333333', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 266,
    category: '图标资源',
    title: 'IcoMoon',
    description: '图标字体生成器',
    url: 'https://icomoon.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#444444', borderRadius: '4px', color: 'white' }}>IM</div>
  },
  {
    id: 267,
    category: '图标资源',
    title: 'Fontello',
    description: '图标字体生成器',
    url: 'https://fontello.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333333', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 268,
    category: '图标资源',
    title: 'Iconscout',
    description: '图标和插图资源',
    url: 'https://iconscout.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5E00', borderRadius: '4px', color: 'white' }}>IS</div>
  },
  {
    id: 269,
    category: '图标资源',
    title: 'Freepik',
    description: '免费图标和插图',
    url: 'https://www.freepik.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2D3748', borderRadius: '4px', color: 'white' }}>FP</div>
  },
  {
    id: 270,
    category: '图标资源',
    title: 'Vecteezy',
    description: '矢量图标和插图',
    url: 'https://www.vecteezy.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1E88E5', borderRadius: '4px', color: 'white' }}>V</div>
  },
  {
    id: 271,
    category: '图标资源',
    title: 'RawPixel',
    description: '免费图标和插图',
    url: 'https://www.rawpixel.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333333', borderRadius: '4px', color: 'white' }}>RP</div>
  },
  {
    id: 272,
    category: '图标资源',
    title: 'Icons8',
    description: '图标和插图资源',
    url: 'https://icons8.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333333', borderRadius: '4px', color: 'white' }}>8</div>
  },
  // AI智能分类
  {
    id: 162,
    category: 'AI智能',
    title: 'Futurepedia',
    description: 'AI 工具点',
    url: 'https://futurepedia.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 163,
    category: 'AI智能',
    title: '优选 AI 导航',
    description: '优选 AI 导航',
    url: 'https://ai-navigation.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>AI</div>
  },
  {
    id: 164,
    category: 'AI智能',
    title: 'PowerfulAI',
    description: '全球最大 AI 工具收集',
    url: 'https://powerfulai.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 165,
    category: 'AI智能',
    title: 'AI 智能岛',
    description: 'AI 综合站',
    url: 'https://ai-island.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2ECC71', borderRadius: '4px', color: 'white' }}>岛</div>
  },
  {
    id: 166,
    category: 'AI智能',
    title: 'AI 标签页',
    description: 'AI 导航大全',
    url: 'https://ai-tabs.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 167,
    category: 'AI智能',
    title: 'ChatGPT',
    description: '世界前沿大模型',
    url: 'https://chat.openai.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#10A37F', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 168,
    category: 'AI智能',
    title: 'New Bing',
    description: '微软必应',
    url: 'https://bing.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0078D7', borderRadius: '4px', color: 'white' }}>B</div>
  },
  {
    id: 169,
    category: 'AI智能',
    title: 'Midjourney',
    description: 'AI 绘画',
    url: 'https://midjourney.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9933CC', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 170,
    category: 'AI智能',
    title: '文心一格',
    description: '百度 AI 绘画',
    url: 'https://yige.baidu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>格</div>
  },
  {
    id: 171,
    category: 'AI智能',
    title: 'Adobe Firefly',
    description: 'Adobe AI 创意工具',
    url: 'https://firefly.adobe.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF3366', borderRadius: '4px', color: 'white' }}>AF</div>
  },
  {
    id: 172,
    category: 'AI智能',
    title: 'DALL·E',
    description: 'OpenAI 绘图',
    url: 'https://openai.com/dall-e-2',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#10A37F', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 173,
    category: 'AI智能',
    title: '文心一言',
    description: '百度对话式大模型',
    url: 'https://yiyan.baidu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>言</div>
  },
  {
    id: 174,
    category: 'AI智能',
    title: '通义千问',
    description: '阿里对话式大模型',
    url: 'https://tongyi.aliyun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>通</div>
  },
  {
    id: 175,
    category: 'AI智能',
    title: 'Lexica',
    description: '文生图',
    url: 'https://lexica.art',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E67E22', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 176,
    category: 'AI智能',
    title: 'LibLibAI',
    description: '国内 AI 创作平台',
    url: 'https://www.liblib.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>LL</div>
  },
  {
    id: 177,
    category: 'AI智能',
    title: 'Prezi',
    description: 'AI 制作 PPT',
    url: 'https://prezi.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0099CC', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 178,
    category: 'AI智能',
    title: 'AIPPT',
    description: 'AI 生成 PPT',
    url: 'https://aippt.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>AP</div>
  },
  {
    id: 179,
    category: 'AI智能',
    title: 'Stable Diffusion',
    description: 'AI 绘画',
    url: 'https://stability.ai/stable-diffusion',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#34495E', borderRadius: '4px', color: 'white' }}>SD</div>
  },
  {
    id: 180,
    category: 'AI智能',
    title: 'Sora',
    description: '文生视频大模型',
    url: 'https://openai.com/sora',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#10A37F', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 181,
    category: 'AI智能',
    title: 'Notion AI',
    description: 'Notion AI 写作',
    url: 'https://www.notion.so/ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2E2E2E', borderRadius: '4px', color: 'white', fontWeight: 'bold' }}>N</div>
  },
  {
    id: 182,
    category: 'AI智能',
    title: 'Kimi',
    description: 'AI 聊天',
    url: 'https://kimi.moonshot.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>K</div>
  },
  {
    id: 183,
    category: 'AI智能',
    title: 'Runway',
    description: 'AI 视频生成',
    url: 'https://runwayml.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 184,
    category: 'AI智能',
    title: 'Wegic',
    description: 'AI 建站',
    url: 'https://wegic.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>W</div>
  },
  {
    id: 185,
    category: 'AI智能',
    title: 'VectorArt',
    description: '文生矢量图',
    url: 'https://vectorart.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>V</div>
  },
  {
    id: 186,
    category: 'AI智能',
    title: 'Stable Audio',
    description: '文生音频',
    url: 'https://stability.ai/stable-audio',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#34495E', borderRadius: '4px', color: 'white' }}>SA</div>
  },
  {
    id: 187,
    category: 'AI智能',
    title: 'KREA',
    description: '哈苏 AI 工具',
    url: 'https://www.krea.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E67E22', borderRadius: '4px', color: 'white' }}>K</div>
  },
  {
    id: 188,
    category: 'AI智能',
    title: 'Ollama',
    description: '运行大语言模型',
    url: 'https://ollama.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>O</div>
  },
  {
    id: 189,
    category: 'AI智能',
    title: 'Diffy AI',
    description: '开源 AI 应用开发',
    url: 'https://diffy.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 190,
    category: 'AI智能',
    title: 'Poe',
    description: '聚合 AI 聊天',
    url: 'https://poe.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 191,
    category: 'AI智能',
    title: 'Imagicia',
    description: '文生 AI 应用图形',
    url: 'https://imagicia.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>I</div>
  },
  {
    id: 192,
    category: 'AI智能',
    title: 'Icon Generator',
    description: '图标生成 AI 网站',
    url: 'https://icon-generator.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>IG</div>
  },
  {
    id: 193,
    category: 'AI智能',
    title: 'AI 帮个忙',
    description: '多功能 AI 帮手',
    url: 'https://aibang.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>帮</div>
  },
  {
    id: 194,
    category: 'AI智能',
    title: 'XiaoHu',
    description: 'AI 工具、学院、日报',
    url: 'https://xiaohu.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>小</div>
  },
  {
    id: 195,
    category: 'AI智能',
    title: 'Vega AI',
    description: 'AI 创作平台',
    url: 'https://vega.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>V</div>
  },
  {
    id: 196,
    category: 'AI智能',
    title: '西陆',
    description: '市调 AI 创作',
    url: 'https://xilu.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>西</div>
  },
  {
    id: 197,
    category: 'AI智能',
    title: 'Durable',
    description: 'AI 生成网站',
    url: 'https://durable.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#34495E', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 198,
    category: 'AI智能',
    title: 'STUDIO AI',
    description: 'AI 生成宠物',
    url: 'https://studio.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 199,
    category: 'AI智能',
    title: 'AI-ACG',
    description: '免费 ACG 检索',
    url: 'https://ai-acg.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>ACG</div>
  },
  {
    id: 200,
    category: 'AI智能',
    title: 'Suno',
    description: '文生音频',
    url: 'https://suno.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>Su</div>
  },
  {
    id: 201,
    category: 'AI智能',
    title: 'Luma Dream Machine',
    description: '文、图生成模型',
    url: 'https://lumalabs.ai/dream-machine',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 202,
    category: 'AI智能',
    title: 'Solo',
    description: 'AI 建站',
    url: 'https://solo.to',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>So</div>
  },
  {
    id: 203,
    category: 'AI智能',
    title: 'LensGo',
    description: '文生视频',
    url: 'https://lensgo.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 204,
    category: 'AI智能',
    title: 'Coze',
    description: '字节 AI 工具集合',
    url: 'https://coze.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 205,
    category: 'AI智能',
    title: 'ToonCrafter',
    description: '静态图随动生成动画',
    url: 'https://tooncrafter.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 206,
    category: 'AI智能',
    title: '可灵',
    description: '可灵文本生成',
    url: 'https://keling.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>灵</div>
  },
  {
    id: 207,
    category: 'AI智能',
    title: '可图',
    description: '可图 AI 创作',
    url: 'https://ketu.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>图</div>
  },
  {
    id: 208,
    category: 'AI智能',
    title: 'ChainGPT',
    description: 'AI 模型结合区块链',
    url: 'https://chaingpt.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>CG</div>
  },
  {
    id: 209,
    category: 'AI智能',
    title: 'Upscayl',
    description: '图像超分辨率增强',
    url: 'https://upscayl.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>U</div>
  },
  {
    id: 210,
    category: 'AI智能',
    title: '通往 AGI 之路',
    description: '网站类型的 AI 知识库',
    url: 'https://agi-roadmap.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>AGI</div>
  },
  {
    id: 211,
    category: 'AI智能',
    title: 'Skywork',
    description: 'AI PPT',
    url: 'https://skywork.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 212,
    category: 'AI智能',
    title: 'Ghiblio',
    description: '针对吉卜力风格图像生成',
    url: 'https://ghiblio.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 213,
    category: 'AI智能',
    title: 'Magic Animator',
    description: 'AI 绘制动画',
    url: 'https://magic-animator.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 214,
    category: 'AI智能',
    title: 'WaytoAGI',
    description: 'AI 知识学习工具站',
    url: 'https://waytoagi.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>WA</div>
  },
  {
    id: 215,
    category: 'AI智能',
    title: 'Lovart',
    description: '国产 AI 绘画工具',
    url: 'https://lovart.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 216,
    category: 'AI智能',
    title: 'NoCode',
    description: '免费 AI 生成网站',
    url: 'https://nocode.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>NC</div>
  },
  {
    id: 217,
    category: 'AI智能',
    title: '魔法 AI 绘画',
    description: '开发 AI 应用的应用框架',
    url: 'https://magic-ai.art',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>魔</div>
  },
  {
    id: 218,
    category: 'AI智能',
    title: 'Gemini',
    description: '谷歌大模型',
    url: 'https://gemini.google.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4285F4', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 219,
    category: 'AI智能',
    title: 'Grok',
    description: 'X(Twitter) 模型',
    url: 'https://grok.x.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1DA1F2', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 220,
    category: 'AI智能',
    title: 'MagicMirror',
    description: '开源 AI 实验工具',
    url: 'https://magicmirror.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>MM</div>
  },
  {
    id: 221,
    category: 'AI智能',
    title: 'CopyWeb',
    description: '图生网站',
    url: 'https://copyweb.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>CW</div>
  },
  {
    id: 222,
    category: 'AI智能',
    title: 'ima-pilot',
    description: '阿里 AI 知识问答工具',
    url: 'https://ima-pilot.aliyun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>ima</div>
  },
  {
    id: 223,
    category: 'AI智能',
    title: 'SubEasy',
    description: 'AI 字幕记录',
    url: 'https://subeasy.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>SE</div>
  },
  {
    id: 224,
    category: 'AI智能',
    title: 'GoAct',
    description: '虚拟数字人',
    url: 'https://goact.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>GA</div>
  },
  {
    id: 225,
    category: 'AI智能',
    title: 'Svg.la',
    description: '文生图 svg 图标',
    url: 'https://svg.la',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>SVG</div>
  },
  {
    id: 226,
    category: 'AI智能',
    title: '锐竹 AIPPT',
    description: 'AI 生成 PPT',
    url: 'https://ruizhu-aaippt.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>锐</div>
  },
  {
    id: 227,
    category: 'AI智能',
    title: 'NewAIForYou',
    description: 'AI 产品汇总与指南',
    url: 'https://newaiforyou.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>NA</div>
  },
  {
    id: 228,
    category: 'AI智能',
    title: 'Cursor',
    description: 'AI 写代码',
    url: 'https://cursor.sh',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 229,
    category: 'AI智能',
    title: 'Tensor Art',
    description: 'AI 模型社区',
    url: 'https://tensor.art',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>TA</div>
  },
  {
    id: 230,
    category: 'AI智能',
    title: 'Civitai',
    description: '全球最大的开源模型社区',
    url: 'https://civitai.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 231,
    category: 'AI智能',
    title: 'Hugging Face',
    description: 'AI 开源模型、工具社区',
    url: 'https://huggingface.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>HF</div>
  },
  {
    id: 232,
    category: 'AI智能',
    title: 'Claude',
    description: 'AI 对话生成',
    url: 'https://claude.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>Cl</div>
  },
  {
    id: 233,
    category: 'AI智能',
    title: '郡梦',
    description: '抖音 AI 工具',
    url: 'https://junmeng.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>郡</div>
  },
  {
    id: 234,
    category: 'AI智能',
    title: 'DeepSeek',
    description: '开源编程大模型',
    url: 'https://deepseek.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>DS</div>
  },
  {
    id: 235,
    category: 'AI智能',
    title: '秘塔',
    description: '锐得 AI 搜索',
    url: 'https://mita.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>秘</div>
  },
  {
    id: 236,
    category: 'AI智能',
    title: '星昼',
    description: 'Design Agent',
    url: 'https://xingzhou.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>星</div>
  },
  {
    id: 237,
    category: 'AI智能',
    title: 'Trickle',
    description: 'AI 图片、电商、网站',
    url: 'https://trickle.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 238,
    category: 'AI智能',
    title: 'Seed AI',
    description: '专注 AI 内容创作',
    url: 'https://seedai.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 239,
    category: 'AI智能',
    title: 'AnyGen',
    description: '字节 AI 创作平台',
    url: 'https://anygen.bytedance.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>AG</div>
  },
  {
    id: 240,
    category: 'AI智能',
    title: 'Style AI',
    description: '图像生成创作',
    url: 'https://style.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 241,
    category: 'AI智能',
    title: 'Codebuddy',
    description: '腾讯 AI 代码编辑器插件',
    url: 'https://codebuddy.qq.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>CB</div>
  },
  {
    id: 242,
    category: 'AI智能',
    title: 'Design Prompts',
    description: '多风格提示词提示',
    url: 'https://designprompts.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>DP</div>
  },
  {
    id: 243,
    category: 'AI智能',
    title: 'Trae',
    description: '字节 AI 代码编辑器',
    url: 'https://trae.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>T</div>
  },
  // 代码开发分类
  {
    id: 109,
    category: '代码开发',
    title: 'GitHub',
    description: '全球最大同性交友网',
    url: 'https://github.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 110,
    category: '代码开发',
    title: 'GitLab',
    description: '全球最大代码托管社区',
    url: 'https://gitlab.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FCA121', borderRadius: '4px', color: 'white' }}>GL</div>
  },
  {
    id: 111,
    category: '代码开发',
    title: 'Gitee',
    description: '开发协作平台-码云',
    url: 'https://gitee.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#C71D23', borderRadius: '4px', color: 'white', fontWeight: 'bold' }}>G</div>
  },
  {
    id: 112,
    category: '代码开发',
    title: 'JSONBin.io',
    description: 'JSON 数据云同步',
    url: 'https://jsonbin.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>J</div>
  },
  {
    id: 113,
    category: '代码开发',
    title: 'Flexbox Froggy',
    description: '弹性布局小游戏',
    url: 'https://flexboxfroggy.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 114,
    category: '代码开发',
    title: 'W3C',
    description: '万维网联盟',
    url: 'https://www.w3.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2E8B57', borderRadius: '4px', color: 'white', fontWeight: 'bold' }}>W3C</div>
  },
  {
    id: 115,
    category: '代码开发',
    title: 'W3 School',
    description: 'W3C 中国',
    url: 'https://www.w3school.com.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>W3</div>
  },
  {
    id: 116,
    category: '代码开发',
    title: 'Babel',
    description: 'JS 编译器',
    url: 'https://babeljs.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9DC3E', borderRadius: '4px', color: '#333' }}>B</div>
  },
  {
    id: 117,
    category: '代码开发',
    title: 'JavaScript Info',
    description: '现代 JS 教程',
    url: 'https://javascript.info',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F7DF1E', borderRadius: '4px', color: '#333' }}>JS</div>
  },
  {
    id: 118,
    category: '代码开发',
    title: 'MDN',
    description: '仅做技术参考',
    url: 'https://developer.mozilla.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#20123A', borderRadius: '4px', color: 'white' }}>MDN</div>
  },
  {
    id: 119,
    category: '代码开发',
    title: 'Runoob',
    description: '菜鸟教程',
    url: 'https://www.runoob.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 120,
    category: '代码开发',
    title: 'JSON Crack',
    description: '可视化 JSON 验证',
    url: 'https://jsoncrack.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#6C63FF', borderRadius: '4px', color: 'white' }}>JC</div>
  },
  {
    id: 121,
    category: '代码开发',
    title: 'highlight.js',
    description: '代码着色',
    url: 'https://highlightjs.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>HL</div>
  },
  {
    id: 122,
    category: '代码开发',
    title: 'Algolia',
    description: '第三方搜索引擎方案',
    url: 'https://www.algolia.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00AEFF', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 123,
    category: '代码开发',
    title: 'FileZilla',
    description: 'FTP 客户端',
    url: 'https://filezilla-project.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>FZ</div>
  },
  {
    id: 124,
    category: '代码开发',
    title: 'Genymotion',
    description: 'Android 模拟器',
    url: 'https://www.genymotion.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 125,
    category: '代码开发',
    title: 'Jekyll',
    description: '静态网站生成器',
    url: 'https://jekyllrb.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#CC0000', borderRadius: '4px', color: 'white' }}>J</div>
  },
  {
    id: 126,
    category: '代码开发',
    title: 'Jsdelivr',
    description: 'CDN 资源托管',
    url: 'https://www.jsdelivr.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>JS</div>
  },
  {
    id: 127,
    category: '代码开发',
    title: 'cdnjs',
    description: 'CDN 资源托管',
    url: 'https://cdnjs.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1E88E5', borderRadius: '4px', color: 'white' }}>CDN</div>
  },
  {
    id: 128,
    category: '代码开发',
    title: 'VSCode Dev',
    description: 'VSCode 在线版',
    url: 'https://vscode.dev',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#007ACC', borderRadius: '4px', color: 'white' }}>VS</div>
  },
  {
    id: 129,
    category: '代码开发',
    title: '金钛公开课',
    description: '学习现代 Web 编程',
    url: 'https://jintai.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFD700', borderRadius: '4px', color: '#333' }}>金</div>
  },
  {
    id: 130,
    category: '代码开发',
    title: 'Design-Code',
    description: '帮助你 React、Swift 学习网站',
    url: 'https://designcode.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#6C63FF', borderRadius: '4px', color: 'white' }}>DC</div>
  },
  {
    id: 131,
    category: '代码开发',
    title: '前端食堂',
    description: '前端资源聚合平台',
    url: 'https://qianduan.store',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>食</div>
  },
  {
    id: 132,
    category: '代码开发',
    title: 'Stately',
    description: '可视化状态机研究 logic',
    url: 'https://stately.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 133,
    category: '代码开发',
    title: 'CSS Pro',
    description: '在浏览器所见即所得',
    url: 'https://css-pro.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>CSS</div>
  },
  {
    id: 134,
    category: '代码开发',
    title: 'SVG Paths',
    description: '深入了解 SVG',
    url: 'https://svg-paths.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>SVG</div>
  },
  {
    id: 135,
    category: '代码开发',
    title: 'CSS Layout Generator',
    description: '介绍 CSS 常用布局',
    url: 'https://csslayoutgenerator.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>CL</div>
  },
  {
    id: 136,
    category: '代码开发',
    title: 'Visualization Collection',
    description: '收集前端视觉效果案例',
    url: 'https://visualization-collection.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>VC</div>
  },
  {
    id: 137,
    category: '代码开发',
    title: 'Animista',
    description: 'CSS 动画效果大全',
    url: 'https://animista.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 138,
    category: '代码开发',
    title: 'Alibaba Family',
    description: '前端架构师内功修炼',
    url: 'https://family.alibaba.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>阿</div>
  },
  {
    id: 139,
    category: '代码开发',
    title: 'Hello Code',
    description: '前端编程',
    url: 'https://hellocode.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333', borderRadius: '4px', color: 'white' }}>HC</div>
  },
  {
    id: 140,
    category: '代码开发',
    title: 'animata',
    description: '开发动画效果',
    url: 'https://animata.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFD700', borderRadius: '4px', color: '#333' }}>A</div>
  },
  {
    id: 141,
    category: '代码开发',
    title: 'Aceternity UI',
    description: '开源精美网页效果',
    url: 'https://aceternity.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#6C63FF', borderRadius: '4px', color: 'white' }}>AU</div>
  },
  {
    id: 142,
    category: '代码开发',
    title: 'Magic UI',
    description: '免费前端开源图标设计',
    url: 'https://magicui.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 143,
    category: '代码开发',
    title: 'Swiper 中文网',
    description: '开源触摸滑动插件',
    url: 'https://www.swiper.com.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 144,
    category: '代码开发',
    title: 'Matter.js',
    description: '2D 物理引擎',
    url: 'https://brm.io/matter-js',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 145,
    category: '代码开发',
    title: 'CSS 可视化',
    description: 'CSS 工具大全',
    url: 'https://css-visualizer.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>CSS</div>
  },
  {
    id: 146,
    category: '代码开发',
    title: 'Universe',
    description: '开源前端示例',
    url: 'https://universe.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1E88E5', borderRadius: '4px', color: 'white' }}>U</div>
  },
  {
    id: 147,
    category: '代码开发',
    title: 'CSS Loaders',
    description: '各种 CSS 动效',
    url: 'https://css-loaders.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>CL</div>
  },
  {
    id: 148,
    category: '代码开发',
    title: 'CSSWG',
    description: 'W3C CSS 工作组',
    url: 'https://www.w3.org/Style/CSS/',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>CSS</div>
  },
  {
    id: 149,
    category: '代码开发',
    title: 'Responsively',
    description: '一览所有设备效果',
    url: 'https://responsively.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 150,
    category: '代码开发',
    title: 'LDRS',
    description: '炫酷的动态加载图标',
    url: 'https://ldrs.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 151,
    category: '代码开发',
    title: 'Swiper',
    description: '开源触摸滑动插件',
    url: 'https://swiperjs.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 152,
    category: '代码开发',
    title: 'CSS-Tricks',
    description: '一些有价值的知识',
    url: 'https://css-tricks.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>CT</div>
  },
  {
    id: 153,
    category: '代码开发',
    title: '3D Motion Graphics',
    description: '免费 3d 引擎动画',
    url: 'https://3dmotiongraphics.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#6C63FF', borderRadius: '4px', color: 'white' }}>3D</div>
  },
  {
    id: 154,
    category: '代码开发',
    title: 'Google Colab',
    description: '谷歌云端部署 Python (代码)',
    url: 'https://colab.research.google.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4285F4', borderRadius: '4px', color: 'white' }}>GC</div>
  },
  {
    id: 155,
    category: '代码开发',
    title: 'EasySpider',
    description: '爬虫工具',
    url: 'https://easyspider.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>ES</div>
  },
  {
    id: 156,
    category: '代码开发',
    title: 'Anime.js',
    description: 'JS 动画库',
    url: 'https://animejs.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 157,
    category: '代码开发',
    title: '21st.dev',
    description: '免费前端动画库',
    url: 'https://21st.dev',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1E88E5', borderRadius: '4px', color: 'white' }}>21</div>
  },
  {
    id: 158,
    category: '代码开发',
    title: 'React Bits',
    description: '开源 React 组件库',
    url: 'https://reactbits.dev',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#61DAFB', borderRadius: '4px', color: '#333' }}>RB</div>
  },
  {
    id: 159,
    category: '代码开发',
    title: 'Clippy',
    description: 'css clip-path',
    url: 'https://bennettfeely.com/clippy',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 160,
    category: '代码开发',
    title: 'Rough.js',
    description: '开源手绘风格图库',
    url: 'https://roughjs.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 161,
    category: '代码开发',
    title: 'JSON Hero',
    description: '可视化 JSON 数据',
    url: 'https://jsonhero.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>JH</div>
  },
  // 知识文档分类
  {
    id: 84,
    category: '知识文档',
    title: 'Notion',
    description: '笔记软件应用',
    url: 'https://www.notion.so',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2E2E2E', borderRadius: '4px', color: 'white', fontWeight: 'bold' }}>N</div>
  },
  {
    id: 85,
    category: '知识文档',
    title: 'Obsidian',
    description: '本地知识管理工具',
    url: 'https://obsidian.md',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#483699', borderRadius: '4px', color: 'white' }}>O</div>
  },
  {
    id: 86,
    category: '知识文档',
    title: 'Typora',
    description: 'Markdown 编辑器',
    url: 'https://typora.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white', fontWeight: 'bold' }}>T</div>
  },
  {
    id: 87,
    category: '知识文档',
    title: 'FlowUs',
    description: '知识管理协作平台',
    url: 'https://flowus.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFD166', borderRadius: '4px', color: '#333', fontWeight: 'bold' }}>F</div>
  },
  {
    id: 88,
    category: '知识文档',
    title: '飞书文档',
    description: '多人实时在线文档',
    url: 'https://www.feishu.cn/product/wiki',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#007AFF', borderRadius: '4px', color: 'white' }}>飞</div>
  },
  {
    id: 89,
    category: '知识文档',
    title: 'ProcessOn',
    description: '在线流程图、思维导图',
    url: 'https://www.processon.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 90,
    category: '知识文档',
    title: 'XMind',
    description: '思维导图软件',
    url: 'https://www.xmind.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>X</div>
  },
  {
    id: 91,
    category: '知识文档',
    title: 'MindManager',
    description: '思维导图工具',
    url: 'https://www.mindmanager.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 92,
    category: '知识文档',
    title: 'GitMind',
    description: '在线思维导图工具',
    url: 'https://gitmind.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 93,
    category: '知识文档',
    title: '幕布',
    description: '思维导图+文档',
    url: 'https://mubu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>幕</div>
  },
  {
    id: 94,
    category: '知识文档',
    title: '印象笔记',
    description: '轻松记录一切',
    url: 'https://www.yinxiang.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#20B038', borderRadius: '4px', color: 'white' }}>印</div>
  },
  {
    id: 95,
    category: '知识文档',
    title: 'GitBook',
    description: '知识管理工具',
    url: 'https://www.gitbook.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333', borderRadius: '4px', color: 'white' }}>GB</div>
  },
  {
    id: 96,
    category: '知识文档',
    title: 'Google Docs',
    description: '谷歌在线文档',
    url: 'https://docs.google.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4285F4', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 97,
    category: '知识文档',
    title: 'Grammarly',
    description: '语法检查工具',
    url: 'https://www.grammarly.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#7C4DFF', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 98,
    category: '知识文档',
    title: 'Cubox',
    description: '个人知识小助手',
    url: 'https://cubox.pro',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 99,
    category: '知识文档',
    title: 'Flomo',
    description: '专注记录，灵感收集',
    url: 'https://flomoapp.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 100,
    category: '知识文档',
    title: 'MarkEditor',
    description: 'Markdown 写作工具',
    url: 'https://markeditor.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 101,
    category: '知识文档',
    title: 'Bear',
    description: 'Markdown 写作工具',
    url: 'https://bear.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5F56', borderRadius: '4px', color: 'white' }}>B</div>
  },
  {
    id: 102,
    category: '知识文档',
    title: 'Affine',
    description: '开源笔记工具',
    url: 'https://affine.pro',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#6C63FF', borderRadius: '4px', color: 'white', fontWeight: 'bold' }}>A</div>
  },
  {
    id: 103,
    category: '知识文档',
    title: 'Hexo',
    description: '构建博客站点',
    url: 'https://hexo.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1E88E5', borderRadius: '4px', color: 'white', fontWeight: 'bold' }}>H</div>
  },
  {
    id: 104,
    category: '知识文档',
    title: 'VuePress',
    description: '构建文档站点',
    url: 'https://vuepress.vuejs.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4FC08D', borderRadius: '4px', color: 'white' }}>VP</div>
  },
  {
    id: 105,
    category: '知识文档',
    title: 'Docsify',
    description: '构建文档站点',
    url: 'https://docsify.js.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#41B883', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 106,
    category: '知识文档',
    title: 'Docusaurus',
    description: '构建文档站点',
    url: 'https://docusaurus.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2563EB', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 107,
    category: '知识文档',
    title: 'Hugo',
    description: '构建文档站点',
    url: 'https://gohugo.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF4088', borderRadius: '4px', color: 'white', fontWeight: 'bold' }}>H</div>
  },
  {
    id: 108,
    category: '知识文档',
    title: '语雀',
    description: '知识创作与分享工具',
    url: 'https://www.yuque.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1890FF', borderRadius: '4px', color: 'white' }}>语</div>
  },
  // 协同办公分类
  {
    id: 63,
    category: '协同办公',
    title: 'Teambition',
    description: '团队协作工具',
    url: 'https://www.teambition.com',
    icon: <img src="/icons/协同办公/teambition.svg" alt="Teambition" />
  },
  {
    id: 64,
    category: '协同办公',
    title: '飞书',
    description: '字节跳动旗下企业协作平台',
    url: 'https://www.feishu.cn',
    icon: <img src="/icons/协同办公/feishu.svg" alt="飞书" />
  },
  {
    id: 65,
    category: '协同办公',
    title: 'Coding',
    description: '代码托管与协作平台',
    url: 'https://coding.net',
    icon: <img src="/icons/协同办公/coding.svg" alt="Coding" />
  },
  {
    id: 66,
    category: '协同办公',
    title: 'Tower',
    description: '项目管理工具',
    url: 'https://tower.im',
    icon: <img src="/icons/协同办公/tower.svg" alt="Tower" />
  },
  {
    id: 67,
    category: '协同办公',
    title: 'Worktile',
    description: '企业协作平台',
    url: 'https://worktile.com',
    icon: <img src="/icons/协同办公/worktile.svg" alt="Worktile" />
  },
  {
    id: 68,
    category: '协同办公',
    title: 'Atlassian',
    description: '企业软件提供商',
    url: 'https://www.atlassian.com',
    icon: <img src="/icons/协同办公/atlassian.svg" alt="Atlassian" />
  },
  {
    id: 69,
    category: '协同办公',
    title: 'Tpad',
    description: '团队协作工具',
    url: 'https://tpad.io',
    icon: <img src="/icons/协同办公/tpad.svg" alt="Tpad" />
  },
  {
    id: 70,
    category: '协同办公',
    title: 'ProWork',
    description: '项目管理工具',
    url: 'https://prowork.io',
    icon: <img src="/icons/协同办公/prowork.svg" alt="ProWork" />
  },
  {
    id: 71,
    category: '协同办公',
    title: '轻雀',
    description: '字节跳动旗下项目管理工具',
    url: 'https://www.qingque.cn',
    icon: <img src="/icons/协同办公/qingque.svg" alt="轻雀" />
  },
  {
    id: 72,
    category: '协同办公',
    title: 'Monday',
    description: '项目管理平台',
    url: 'https://monday.com',
    icon: <img src="/icons/协同办公/monday.svg" alt="Monday" />
  },
  {
    id: 73,
    category: '协同办公',
    title: 'Trello',
    description: '看板项目管理工具',
    url: 'https://trello.com',
    icon: <img src="/icons/协同办公/trello.svg" alt="Trello" />
  },
  {
    id: 74,
    category: '协同办公',
    title: 'Linear',
    description: '软件项目管理工具',
    url: 'https://linear.app',
    icon: <img src="/icons/协同办公/linear.svg" alt="Linear" />
  },
  {
    id: 75,
    category: '协同办公',
    title: 'Height',
    description: '项目管理工具',
    url: 'https://height.app',
    icon: <img src="/icons/协同办公/height.svg" alt="Height" />
  },
  {
    id: 76,
    category: '协同办公',
    title: 'Frame.io',
    description: '视频协作平台',
    url: 'https://frame.io',
    icon: <img src="/icons/协同办公/frameio.svg" alt="Frame.io" />
  },
  {
    id: 77,
    category: '协同办公',
    title: 'Walling',
    description: '团队协作工具',
    url: 'https://walling.io',
    icon: <img src="/icons/协同办公/walling.svg" alt="Walling" />
  },
  {
    id: 78,
    category: '协同办公',
    title: 'Preceden',
    description: '时间线制作工具',
    url: 'https://preceden.com',
    icon: <img src="/icons/协同办公/preceden.svg" alt="Preceden" />
  },
  {
    id: 79,
    category: '协同办公',
    title: 'ClickUp',
    description: '项目管理平台',
    url: 'https://clickup.com',
    icon: <img src="/icons/协同办公/clickup.svg" alt="ClickUp" />
  },
  {
    id: 80,
    category: '协同办公',
    title: 'Tana',
    description: '知识管理工具',
    url: 'https://tana.inc',
    icon: <img src="/icons/协同办公/tana.svg" alt="Tana" />
  },
  {
    id: 81,
    category: '协同办公',
    title: 'Box',
    description: '云存储服务',
    url: 'https://www.box.com',
    icon: <img src="/icons/协同办公/box.svg" alt="Box" />
  },
  // 设计灵感分类
  {
    id: 403,
    category: '设计灵感',
    title: 'Dribbble',
    description: '设计灵感分享平台',
    url: 'https://dribbble.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#EA4C89', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 404,
    category: '设计灵感',
    title: 'Behance',
    description: '创意作品展示平台',
    url: 'https://behance.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1769FF', borderRadius: '4px', color: 'white' }}>B</div>
  },
  {
    id: 405,
    category: '设计灵感',
    title: 'Pinterest',
    description: '图片分享社交平台',
    url: 'https://pinterest.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E60023', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 406,
    category: '设计灵感',
    title: 'Awwwards',
    description: '优秀网站设计展示',
    url: 'https://www.awwwards.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6161', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 407,
    category: '设计灵感',
    title: 'Designspiration',
    description: '设计灵感收集平台',
    url: 'https://www.designspiration.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 408,
    category: '设计灵感',
    title: 'Creative Bloq',
    description: '创意设计资源网站',
    url: 'https://www.creativebloq.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>CB</div>
  },
  {
    id: 409,
    category: '设计灵感',
    title: 'Design Observer',
    description: '设计评论与分析',
    url: 'https://designobserver.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>DO</div>
  },
  {
    id: 410,
    category: '设计灵感',
    title: 'Smashing Magazine',
    description: 'Web设计与开发资源',
    url: 'https://www.smashingmagazine.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E60023', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 411,
    category: '设计灵感',
    title: 'CSS Design Awards',
    description: 'CSS设计奖项',
    url: 'https://www.cssdesignawards.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2ECC71', borderRadius: '4px', color: 'white' }}>CSS</div>
  },
  {
    id: 412,
    category: '设计灵感',
    title: 'Lapa',
    description: 'UI设计灵感',
    url: 'https://www.lapa.ninja',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 413,
    category: '设计灵感',
    title: 'UI Movement',
    description: 'UI动效设计灵感',
    url: 'https://uimovement.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#34495E', borderRadius: '4px', color: 'white' }}>UIM</div>
  },
  {
    id: 414,
    category: '设计灵感',
    title: 'CollectUI',
    description: 'UI组件设计灵感',
    url: 'https://collectui.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>CU</div>
  },
  {
    id: 415,
    category: '设计灵感',
    title: 'InVision',
    description: '产品设计协作平台',
    url: 'https://www.invisionapp.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF3366', borderRadius: '4px', color: 'white' }}>I</div>
  },
  {
    id: 416,
    category: '设计灵感',
    title: 'Figma Community',
    description: 'Figma设计社区',
    url: 'https://www.figma.com/community',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F24E1E', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 417,
    category: '设计灵感',
    title: 'Adobe XD Ideas',
    description: 'Adobe XD设计社区',
    url: 'https://xd.adobe.com/ideas',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF61F6', borderRadius: '4px', color: 'white' }}>XD</div>
  },
  {
    id: 418,
    category: '设计灵感',
    title: 'UX Collective',
    description: '用户体验设计社区',
    url: 'https://uxdesign.cc',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#007AFF', borderRadius: '4px', color: 'white' }}>UX</div>
  },
  {
    id: 419,
    category: '设计灵感',
    title: 'Designer News',
    description: '设计师新闻社区',
    url: 'https://www.designernews.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2ECC71', borderRadius: '4px', color: 'white' }}>DN</div>
  },
  {
    id: 420,
    category: '设计灵感',
    title: 'Sidebar',
    description: '设计资源与灵感',
    url: 'https://sidebar.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 421,
    category: '设计灵感',
    title: 'UX Planet',
    description: '用户体验设计资源',
    url: 'https://uxplanet.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>UXP</div>
  },
  {
    id: 422,
    category: '设计灵感',
    title: 'Design Taxi',
    description: '设计新闻与灵感',
    url: 'https://designtaxi.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>DT</div>
  },
  {
    id: 423,
    category: '设计灵感',
    title: 'The Design Blog',
    description: '设计博客',
    url: 'https://thedesignblog.co.uk',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>TDB</div>
  },
  {
    id: 424,
    category: '设计灵感',
    title: 'Design Milk',
    description: '设计灵感与产品',
    url: 'https://design-milk.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>DM</div>
  },
  {
    id: 425,
    category: '设计灵感',
    title: 'It\'s Nice That',
    description: '创意设计平台',
    url: 'https://www.itsnicethat.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#34495E', borderRadius: '4px', color: 'white' }}>INT</div>
  },
  {
    id: 426,
    category: '设计灵感',
    title: 'Creative Review',
    description: '创意设计评论',
    url: 'https://www.creativereview.co.uk',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>CR</div>
  },
  {
    id: 427,
    category: '设计灵感',
    title: 'Design Week',
    description: '设计行业新闻',
    url: 'https://www.designweek.co.uk',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2ECC71', borderRadius: '4px', color: 'white' }}>DW</div>
  },
  {
    id: 428,
    category: '设计灵感',
    title: 'Brand New',
    description: '品牌设计评论',
    url: 'https://www.underconsideration.com/brandnew',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>BN</div>
  },
  {
    id: 429,
    category: '设计灵感',
    title: 'Typewolf',
    description: '字体设计资源',
    url: 'https://www.typewolf.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>TW</div>
  },
  {
    id: 430,
    category: '设计灵感',
    title: 'Fonts In Use',
    description: '字体使用案例',
    url: 'https://fontsInuse.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>FIU</div>
  },
  {
    id: 431,
    category: '设计灵感',
    title: 'LogoLounge',
    description: '标志设计灵感',
    url: 'https://www.logolounge.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>LL</div>
  },
  {
    id: 432,
    category: '设计灵感',
    title: 'Packaging of The World',
    description: '包装设计灵感',
    url: 'https://packagingoftheworld.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>POTW</div>
  },
  {
    id: 433,
    category: '设计灵感',
    title: 'The Dieline',
    description: '包装设计博客',
    url: 'https://thedieline.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>TD</div>
  },
  {
    id: 434,
    category: '设计灵感',
    title: 'Print Magazine',
    description: '印刷与设计杂志',
    url: 'https://www.printmag.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>PM</div>
  },
  {
    id: 435,
    category: '设计灵感',
    title: 'Communication Arts',
    description: '设计与创意杂志',
    url: 'https://www.commarts.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>CA</div>
  },
  {
    id: 436,
    category: '设计灵感',
    title: 'Eye Magazine',
    description: '国际视觉设计杂志',
    url: 'https://www.eyemagazine.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>E</div>
  },
  {
    id: 437,
    category: '设计灵感',
    title: 'Wallpaper*',
    description: '设计与生活方式杂志',
    url: 'https://www.wallpaper.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>W</div>
  },
  {
    id: 438,
    category: '设计灵感',
    title: 'Core77',
    description: '工业设计资源',
    url: 'https://www.core77.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>C77</div>
  },
  {
    id: 82,
    category: '协同办公',
    title: 'PingCode',
    description: '研发项目管理工具',
    url: 'https://pingcode.com',
    icon: <img src="/icons/协同办公/pingcode.svg" alt="PingCode" />
  },
  {
    id: 83,
    category: '协同办公',
    title: 'Cal.com',
    description: '日历预约工具',
    url: 'https://cal.com',
    icon: <img src="/icons/协同办公/cal.svg" alt="Cal.com" />
  },
  // 高清图库分类
  {
    id: 439,
    category: '高清图库',
    title: 'Moviemania',
    description: '电影海报下载',
    url: 'https://moviemania.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 440,
    category: '高清图库',
    title: 'Wallroom',
    description: '高清壁纸',
    url: 'https://wallroom.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>W</div>
  },
  {
    id: 441,
    category: '高清图库',
    title: 'Pixabay',
    description: '免费高清图库',
    url: 'https://pixabay.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2ECC71', borderRadius: '4px', color: 'white' }}>PX</div>
  },
  {
    id: 442,
    category: '高清图库',
    title: 'Unsplash',
    description: '免费图库',
    url: 'https://unsplash.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333', borderRadius: '4px', color: 'white' }}>U</div>
  },
  {
    id: 443,
    category: '高清图库',
    title: 'Life of pix',
    description: '免费高清图库',
    url: 'https://lifeofpix.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 444,
    category: '高清图库',
    title: '500PX',
    description: '图分享、售卖平台',
    url: 'https://500px.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>5</div>
  },
  {
    id: 445,
    category: '高清图库',
    title: 'Pexels',
    description: '免费高清图库',
    url: 'https://pexels.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 446,
    category: '高清图库',
    title: 'Madeleine',
    description: '每日精选免费图片',
    url: 'https://madeleine.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 447,
    category: '高清图库',
    title: 'Jeshoots',
    description: '免费图库',
    url: 'https://jeshoots.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>J</div>
  },
  {
    id: 448,
    category: '高清图库',
    title: 'Everypixel',
    description: '免费图库',
    url: 'https://everypixel.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>E</div>
  },
  {
    id: 449,
    category: '高清图库',
    title: 'Stockio',
    description: '商用图库',
    url: 'https://stockio.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 450,
    category: '高清图库',
    title: 'Getty Images',
    description: '站酷海洛、视觉',
    url: 'https://gettyimages.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#34495E', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 451,
    category: '高清图库',
    title: 'ArtStation',
    description: '艺术、3D、游戏、概念图',
    url: 'https://artstation.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#007AFF', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 452,
    category: '高清图库',
    title: 'NOTCOT',
    description: '灵感、创意图',
    url: 'https://notcot.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333', borderRadius: '4px', color: 'white' }}>N</div>
  },
  {
    id: 453,
    category: '高清图库',
    title: 'Baubauhaus',
    description: '艺术、时尚、创意图库',
    url: 'https://baubauhaus.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E67E22', borderRadius: '4px', color: 'white' }}>B</div>
  },
  {
    id: 454,
    category: '高清图库',
    title: '全景网',
    description: '商用图库',
    url: 'https://quanjing.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>全</div>
  },
  {
    id: 455,
    category: '高清图库',
    title: 'Veer',
    description: '图片、插画、视频',
    url: 'https://veer.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>V</div>
  },
  {
    id: 456,
    category: '高清图库',
    title: '锐景创意',
    description: '商用图片素材',
    url: 'https://ruijing.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>锐</div>
  },
  {
    id: 457,
    category: '高清图库',
    title: 'Hippopx',
    description: '免费版权图库',
    url: 'https://hippopx.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#34495E', borderRadius: '4px', color: 'white' }}>H</div>
  },
  {
    id: 458,
    category: '高清图库',
    title: '阿里巴巴图库',
    description: '阿里巴巴正版图库',
    url: 'https://alibaba.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>阿</div>
  },
  {
    id: 459,
    category: '高清图库',
    title: '视觉中国',
    description: '正版图片库',
    url: 'https://vcg.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>视</div>
  },
  {
    id: 460,
    category: '高清图库',
    title: 'The Big Picture',
    description: '环球摄影',
    url: 'https://thebigpicture.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>BP</div>
  },
  {
    id: 461,
    category: '高清图库',
    title: 'UWM',
    description: '威斯康星大学收藏图片',
    url: 'https://uwm.edu',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>UWM</div>
  },
  {
    id: 462,
    category: '高清图库',
    title: 'Public Work',
    description: '免费艺术相片',
    url: 'https://publicwork.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>PW</div>
  },
  // 设计素材分类
  {
    id: 463,
    category: '设计素材',
    title: 'UpLabs',
    description: '优质设计资源',
    url: 'https://uplabs.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#50E3C2', borderRadius: '4px', color: 'white' }}>Up</div>
  },
  {
    id: 464,
    category: '设计素材',
    title: '千图网',
    description: '免费、商用设计素材',
    url: 'https://588ku.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>千</div>
  },
  {
    id: 465,
    category: '设计素材',
    title: '包图网',
    description: '商用素材',
    url: 'https://ibaotu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>包</div>
  },
  {
    id: 466,
    category: '设计素材',
    title: '昵图网',
    description: '中年设计素材网',
    url: 'https://nipic.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>昵</div>
  },
  {
    id: 467,
    category: '设计素材',
    title: '素材中国',
    description: '免费素材',
    url: 'https://sccnn.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>素</div>
  },
  {
    id: 468,
    category: '设计素材',
    title: '摄图网',
    description: '商用设计素材',
    url: 'https://699pic.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>摄</div>
  },
  {
    id: 469,
    category: '设计素材',
    title: '拜图设计',
    description: '设计开源素材',
    url: 'https://baitudesign.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>拜</div>
  },
  {
    id: 470,
    category: '设计素材',
    title: 'DOOOOOR',
    description: '素材下载、收录源',
    url: 'https://dooooor.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 471,
    category: '设计素材',
    title: '美工云',
    description: '商用商用素材',
    url: 'https://meigongyun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5722', borderRadius: '4px', color: 'white' }}>美</div>
  },
  {
    id: 472,
    category: '设计素材',
    title: 'NicePSD',
    description: '优质设计素材',
    url: 'https://nicepsd.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>N</div>
  },
  {
    id: 473,
    category: '设计素材',
    title: 'Pixeden',
    description: '免费设计素材',
    url: 'https://pixeden.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 474,
    category: '设计素材',
    title: 'PSD Repo',
    description: '免费 PSD 素材',
    url: 'https://psdrepo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>PSD</div>
  },
  {
    id: 475,
    category: '设计素材',
    title: 'Sketch Repo',
    description: '免费 Sketch 素材',
    url: 'https://sketchrepo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5722', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 476,
    category: '设计素材',
    title: 'BannerDesign',
    description: 'Banner 搜索',
    url: 'https://bannerdesign.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>B</div>
  },
  {
    id: 477,
    category: '设计素材',
    title: 'Vecteezy',
    description: '区别还不错的素材网',
    url: 'https://vecteezy.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>V</div>
  },
  {
    id: 478,
    category: '设计素材',
    title: 'Placeit',
    description: '样机素材',
    url: 'https://placeit.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 479,
    category: '设计素材',
    title: 'Subtle Patterns',
    description: '网站背景纹理',
    url: 'https://subtlepatterns.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>SP</div>
  },
  {
    id: 480,
    category: '设计素材',
    title: 'Coverr',
    description: '网站背景视频素材',
    url: 'https://coverr.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 481,
    category: '设计素材',
    title: 'MockUPPhone',
    description: '设计样机网站',
    url: 'https://mockupphone.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 482,
    category: '设计素材',
    title: '人人素材',
    description: '专业 CG 素材',
    url: 'https://rrcg.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>人</div>
  },
  {
    id: 483,
    category: '设计素材',
    title: 'Textures',
    description: '3D 材料、纹理素材',
    url: 'https://textures.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 484,
    category: '设计素材',
    title: 'Slidesgo',
    description: '优质 ppt 模板',
    url: 'https://slidesgo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 485,
    category: '设计素材',
    title: 'Canva 可画',
    description: '免费设计模板',
    url: 'https://canva.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00C853', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 486,
    category: '设计素材',
    title: 'Uppbest',
    description: '视频配乐素材',
    url: 'https://uppbeat.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5722', borderRadius: '4px', color: 'white' }}>U</div>
  },
  {
    id: 487,
    category: '设计素材',
    title: '爱给',
    description: '音效配乐素材',
    url: 'https://aigei.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>爱</div>
  },
  {
    id: 488,
    category: '设计素材',
    title: 'Shots',
    description: '作品集和网站',
    url: 'https://shots.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 489,
    category: '设计素材',
    title: '免费图片网',
    description: '免费素材',
    url: 'https://freepik.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>免</div>
  },
  {
    id: 490,
    category: '设计素材',
    title: 'Smartmockups',
    description: '在线样机',
    url: 'https://smartmockups.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>SM</div>
  },
  {
    id: 491,
    category: '设计素材',
    title: 'GradientsHub',
    description: '网页渐变、渐变色谱',
    url: 'https://gradientshub.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 492,
    category: '设计素材',
    title: 'Items.Design',
    description: 'AI 生成创意素材',
    url: 'https://items.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>I</div>
  },
  // 字体资源分类
  {
    id: 493,
    category: '字体资源',
    title: '求字体',
    description: '字体识别与下载',
    url: 'https://qiuziti.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>求</div>
  },
  {
    id: 494,
    category: '字体资源',
    title: '字体天下',
    description: '免费下载规范字体',
    url: 'https://fontstianxia.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>字</div>
  },
  {
    id: 495,
    category: '字体资源',
    title: 'Adobe Fonts',
    description: 'Adobe 合作厂字体',
    url: 'https://fonts.adobe.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF3366', borderRadius: '4px', color: 'white' }}>f</div>
  },
  {
    id: 496,
    category: '字体资源',
    title: '猫啃网',
    description: '免费中文字体下载',
    url: 'https://maoken.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>猫</div>
  },
  {
    id: 497,
    category: '字体资源',
    title: 'iFonts',
    description: '字体助手',
    url: 'https://ifonts.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 498,
    category: '字体资源',
    title: '字由',
    description: '让设计更有价值',
    url: 'https://www.hellofont.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>由</div>
  },
  {
    id: 499,
    category: '字体资源',
    title: '字客网',
    description: '字体下载',
    url: 'https://zikewang.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>字</div>
  },
  {
    id: 500,
    category: '字体资源',
    title: 'FontSpace',
    description: '免费字体下载',
    url: 'https://fontspace.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>FS</div>
  },
  {
    id: 501,
    category: '字体资源',
    title: 'Font-carrier',
    description: '字体构造器，字体转队',
    url: 'https://font-carrier.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>FC</div>
  },
  {
    id: 502,
    category: '字体资源',
    title: 'FontCreator',
    description: 'Windows 字体编辑器',
    url: 'https://fontcreator.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>FC</div>
  },
  {
    id: 503,
    category: '字体资源',
    title: 'FontLab',
    description: 'Mac 字体编辑工具',
    url: 'https://fontlab.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>FL</div>
  },
  {
    id: 504,
    category: '字体资源',
    title: 'Glyphs',
    description: '字体编辑工具',
    url: 'https://glyphsapp.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 505,
    category: '字体资源',
    title: 'Fontmin',
    description: '字体子集化',
    url: 'https://ecomfe.github.io/fontmin',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>FM</div>
  },
  {
    id: 506,
    category: '字体资源',
    title: 'Fontello',
    description: 'svg 转字体',
    url: 'https://fontello.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>FE</div>
  },
  {
    id: 507,
    category: '字体资源',
    title: 'SVG to Font',
    description: 'svg 转字体',
    url: 'https://svgtofont.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>S2F</div>
  },
  {
    id: 508,
    category: '字体资源',
    title: 'IcoMoon',
    description: '在线 svg 转字体',
    url: 'https://icomoon.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>IM</div>
  },
  {
    id: 509,
    category: '字体资源',
    title: 'Font Shop',
    description: '字体购买、查版权',
    url: 'https://fontshop.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>FS</div>
  },
  {
    id: 510,
    category: '字体资源',
    title: '文鼎字库',
    description: '文字和字体字网',
    url: 'https://foundertype.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>文</div>
  },
  {
    id: 511,
    category: '字体资源',
    title: '字编',
    description: '字体编辑工具',
    url: 'https://zibian.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>编</div>
  },
  {
    id: 512,
    category: '字体资源',
    title: 'DaFont',
    description: '免费字体搜索、下载',
    url: 'https://dafont.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 513,
    category: '字体资源',
    title: 'MyFonts',
    description: '商用字体购买',
    url: 'https://myfonts.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>MF</div>
  },
  {
    id: 514,
    category: '字体资源',
    title: '字咖',
    description: '字体预览、管理工具',
    url: 'https://zikacoffee.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>咖</div>
  },
  {
    id: 515,
    category: '字体资源',
    title: 'Art Text',
    description: '创感艺术效果字体',
    url: 'https://arttextapp.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>AT</div>
  },
  {
    id: 516,
    category: '字体资源',
    title: 'Fontshare',
    description: '免费商用字体',
    url: 'https://fontshare.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 517,
    category: '字体资源',
    title: 'Geist Font',
    description: 'Vercel 为设计和前端的字体',
    url: 'https://vercel.com/font',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000', borderRadius: '4px', color: 'white' }}>G</div>
  },
  // 品牌标识分类
  {
    id: 518,
    category: '品牌标识',
    title: 'Instant Logo Search',
    description: '搜索下载 Logo',
    url: 'https://instantlogosearch.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>🔍</div>
  },
  {
    id: 519,
    category: '品牌标识',
    title: 'Simple Icons',
    description: '免费图标 Logo 下载',
    url: 'https://simpleicons.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>SI</div>
  },
  {
    id: 520,
    category: '品牌标识',
    title: 'Worldvectorlogo',
    description: '搜索下载 Logo',
    url: 'https://worldvectorlogo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>W</div>
  },
  {
    id: 521,
    category: '品牌标识',
    title: 'Logotyp',
    description: '搜索下载 Logo',
    url: 'https://logotyp.us',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 522,
    category: '品牌标识',
    title: 'Seeklogo',
    description: '搜索下载 Logo',
    url: 'https://seeklogo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 523,
    category: '品牌标识',
    title: 'VectorWiki',
    description: '搜索下载 Logo',
    url: 'https://vectorwiki.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>W</div>
  },
  {
    id: 524,
    category: '品牌标识',
    title: 'Logo 神器',
    description: 'Logo 生成器',
    url: 'https://logosc.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>神</div>
  },
  {
    id: 525,
    category: '品牌标识',
    title: 'Logo123',
    description: '123logo 设计师',
    url: 'https://logo123.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>123</div>
  },
  {
    id: 526,
    category: '品牌标识',
    title: 'Logopond',
    description: '找 Logo 灵感',
    url: 'https://logopond.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>LP</div>
  },
  {
    id: 527,
    category: '品牌标识',
    title: 'svg1',
    description: '国外 Logo 下载',
    url: 'https://svg1.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>S1</div>
  },
  {
    id: 528,
    category: '品牌标识',
    title: 'svg-logo',
    description: '国内 Logo 下载',
    url: 'https://svg-logo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>SL</div>
  },
  {
    id: 529,
    category: '品牌标识',
    title: '中国大学徽章',
    description: '中国大学徽章',
    url: 'https://universitybadges.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>中</div>
  },
  {
    id: 530,
    category: '品牌标识',
    title: 'uilogos',
    description: '免费 Logo',
    url: 'https://uilogos.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>U</div>
  },
  // 色彩配色分类
  {
    id: 531,
    category: '色彩配色',
    title: 'Color Hex',
    description: '色彩百科全书',
    url: 'https://www.color-hex.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>CH</div>
  },
  {
    id: 532,
    category: '色彩配色',
    title: 'WebAIM',
    description: '色彩对比度检查',
    url: 'https://webaim.org/resources/contrastchecker',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>WA</div>
  },
  {
    id: 533,
    category: '色彩配色',
    title: 'EightShapes Contrast Grid',
    description: '色彩网块对比实验',
    url: 'https://contrast-grid.eightshapes.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>8S</div>
  },
  {
    id: 534,
    category: '色彩配色',
    title: 'Tint and Shade Generator',
    description: 'Tint, Shade 色阶生成',
    url: 'https://maketintsandshades.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>TS</div>
  },
  {
    id: 535,
    category: '色彩配色',
    title: 'Color.review',
    description: '网页安全色检查',
    url: 'https://color.review',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>CR</div>
  },
  {
    id: 536,
    category: '色彩配色',
    title: 'Color Tool',
    description: 'Material Design 取色',
    url: 'https://material.io/resources/color',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>CT</div>
  },
  {
    id: 537,
    category: '色彩配色',
    title: 'Color Converter',
    description: '色彩值转换',
    url: 'https://www.rgbtohex.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>CC</div>
  },
  {
    id: 538,
    category: '色彩配色',
    title: 'Materialui.co',
    description: '色彩体系集合',
    url: 'https://materialui.co/colors',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 539,
    category: '色彩配色',
    title: 'Adobe Color',
    description: 'Adobe 官方配色工具',
    url: 'https://color.adobe.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF3366', borderRadius: '4px', color: 'white' }}>AC</div>
  },
  {
    id: 540,
    category: '色彩配色',
    title: 'Eve Color',
    description: '输入色值生成配色',
    url: 'https://evecolor.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>EC</div>
  },
  {
    id: 541,
    category: '色彩配色',
    title: 'Palleton',
    description: '色彩搭配',
    url: 'https://paletton.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 542,
    category: '色彩配色',
    title: 'ColorBox',
    description: 'Lyft 配色工具',
    url: 'https://colorbox.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>CB</div>
  },
  {
    id: 543,
    category: '色彩配色',
    title: 'Color Picker',
    description: '随时生成颜色和预览',
    url: 'https://coolors.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>CP</div>
  },
  {
    id: 544,
    category: '色彩配色',
    title: 'Chroma.js Color Palette Helper',
    description: 'HSL 色彩搭配',
    url: 'https://gka.github.io/chroma.js',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>CJS</div>
  },
  {
    id: 545,
    category: '色彩配色',
    title: 'UI Colors',
    description: 'HEX 色生成',
    url: 'https://uicolors.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>UI</div>
  },
  {
    id: 546,
    category: '色彩配色',
    title: 'ColorAide',
    description: '色彩空间切换',
    url: 'https://coloraide.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>CA</div>
  },
  {
    id: 547,
    category: '色彩配色',
    title: 'Color Safe',
    description: '生成符合 WCAG 的色彩',
    url: 'https://colorsafe.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>CS</div>
  },
  {
    id: 548,
    category: '色彩配色',
    title: 'Coolors',
    description: '交互动物色盘工具',
    url: 'https://coolors.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 549,
    category: '色彩配色',
    title: 'Tristen',
    description: 'HCL 配色工具',
    url: 'https://tristen.ca/hcl-picker',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 550,
    category: '色彩配色',
    title: 'IWantHue',
    description: 'HCL 色彩度配色',
    url: 'https://color.adobe.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>IWH</div>
  },
  {
    id: 551,
    category: '色彩配色',
    title: 'RGB Mixer',
    description: 'RGB 配色工具',
    url: 'https://rgb-mixer.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>RGB</div>
  },
  {
    id: 552,
    category: '色彩配色',
    title: 'Colorvis',
    description: 'CIE L*a*b* 配色工具',
    url: 'https://colorvis.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>CV</div>
  },
  {
    id: 553,
    category: '色彩配色',
    title: 'HCL Wizard',
    description: 'HCL 色彩空间分区配色',
    url: 'https://hclwizard.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>HCL</div>
  },
  {
    id: 554,
    category: '色彩配色',
    title: 'Viz Palette',
    description: '可视化调色方案',
    url: 'https://projects.susielu.com/viz-palette',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>VP</div>
  },
  {
    id: 555,
    category: '色彩配色',
    title: 'Leonardo',
    description: '渐变配色、色彩模糊的调色工具',
    url: 'https://leonardocolor.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 556,
    category: '色彩配色',
    title: 'ColorKit',
    description: 'HSL 色彩生成',
    url: 'https://colorkit.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>CK</div>
  },
  {
    id: 557,
    category: '色彩配色',
    title: 'Palette App',
    description: 'HSV 色彩生成',
    url: 'https://palette.supply',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>PA</div>
  },
  {
    id: 558,
    category: '色彩配色',
    title: 'Color Designer',
    description: 'Tint、Shade 色彩生成',
    url: 'https://colordesigner.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>CD</div>
  },
  {
    id: 559,
    category: '色彩配色',
    title: 'Chroma.js',
    description: '开源色彩编辑库',
    url: 'https://gka.github.io/chroma.js',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>CJ</div>
  },
  {
    id: 560,
    category: '色彩配色',
    title: 'Palette generator',
    description: 'OKLCH 色彩工具',
    url: 'https://oklch.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>PG</div>
  },
  {
    id: 561,
    category: '色彩配色',
    title: 'Atmos',
    description: '色彩工具大全',
    url: 'https://atmos.cafe',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 562,
    category: '色彩配色',
    title: 'Alphredo',
    description: '让灰阶不单调的配色一致',
    url: 'https://alphredo.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>AL</div>
  },
  // 设计中心分类
  {
    id: 563,
    category: '设计中心',
    title: '腾讯设计云',
    description: '腾讯设计生态云',
    url: 'https://cloud.tencent.com/act/d2c',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#12B7F5', borderRadius: '4px', color: 'white' }}>腾</div>
  },
  {
    id: 564,
    category: '设计中心',
    title: '腾讯 CDC',
    description: '腾讯设计中心',
    url: 'https://cdc.tencent.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E60012', borderRadius: '4px', color: 'white' }}>CDC</div>
  },
  {
    id: 565,
    category: '设计中心',
    title: '阿里设计云',
    description: '阿里云设计中心',
    url: 'https://www.aliyun.com/product/design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>阿</div>
  },
  {
    id: 566,
    category: '设计中心',
    title: '58 UXD',
    description: '58 设计开放平台',
    url: 'https://uxd.58.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B00', borderRadius: '4px', color: 'white' }}>58</div>
  },
  {
    id: 567,
    category: '设计中心',
    title: 'Jelly',
    description: '京东零售设计平台',
    url: 'https://jelly.jd.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E2231A', borderRadius: '4px', color: 'white' }}>J</div>
  },
  {
    id: 568,
    category: '设计中心',
    title: 'JDR Design',
    description: '京东零售创新设计平台',
    url: 'https://jdr.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E2231A', borderRadius: '4px', color: 'white' }}>JDR</div>
  },
  {
    id: 569,
    category: '设计中心',
    title: 'ISUX',
    description: '腾讯社交设计社区',
    url: 'https://isux.tencent.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#12B7F5', borderRadius: '4px', color: 'white' }}>ISUX</div>
  },
  {
    id: 570,
    category: '设计中心',
    title: 'Meux',
    description: '百度移动设计中心',
    url: 'https://meux.baidu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3178C6', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 571,
    category: '设计中心',
    title: 'Google Design',
    description: '谷歌设计中心',
    url: 'https://design.google',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4285F4', borderRadius: '4px', color: 'white' }}>G</div>
  },
  // 设计工具分类
  {
    id: 572,
    category: '设计工具',
    title: 'Figma',
    description: '神级五端，跟我走',
    url: 'https://figma.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F24E1E', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 573,
    category: '设计工具',
    title: 'Adobe',
    description: '设计巨头',
    url: 'https://adobe.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF3366', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 574,
    category: '设计工具',
    title: 'Eagle',
    description: '素材管理神眼',
    url: 'https://eagle.cool',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4285F4', borderRadius: '4px', color: 'white' }}>E</div>
  },
  {
    id: 575,
    category: '设计工具',
    title: 'Sketch',
    description: 'Mac 绘图工具',
    url: 'https://sketch.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFB347', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 576,
    category: '设计工具',
    title: 'Axure',
    description: '原型设计',
    url: 'https://axure.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#18A0FB', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 577,
    category: '设计工具',
    title: 'Affinity',
    description: '媲美 Adobe 的软件',
    url: 'https://affinity.serif.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#7C5DFA', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 578,
    category: '设计工具',
    title: 'Invision',
    description: '设计协作平台',
    url: 'https://invisionapp.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF3366', borderRadius: '4px', color: 'white' }}>I</div>
  },
  {
    id: 579,
    category: '设计工具',
    title: 'Abstract',
    description: '设计 Git 化管理',
    url: 'https://abstract.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#111', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 580,
    category: '设计工具',
    title: 'Protopie',
    description: '交互原型工具',
    url: 'https://protopie.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 581,
    category: '设计工具',
    title: 'Origami',
    description: '交互原型工具',
    url: 'https://origami.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>O</div>
  },
  {
    id: 582,
    category: '设计工具',
    title: 'Principle',
    description: '交互设计工具',
    url: 'https://principleformac.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 583,
    category: '设计工具',
    title: 'Flinto',
    description: '动效及交互设计',
    url: 'https://flinto.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 584,
    category: '设计工具',
    title: 'UXPin',
    description: '设计协作、逻辑协作',
    url: 'https://uxpin.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>UX</div>
  },
  {
    id: 585,
    category: '设计工具',
    title: 'Avocode',
    description: '设计标注工具',
    url: 'https://avocode.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 586,
    category: '设计工具',
    title: 'Zeroheight',
    description: '像写文档一样设计系统',
    url: 'https://zeroheight.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>Z</div>
  },
  {
    id: 587,
    category: '设计工具',
    title: 'Overflow',
    description: '交互设计师的流程图',
    url: 'https://overflow.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>O</div>
  },
  {
    id: 588,
    category: '设计工具',
    title: 'Lingo',
    description: '设计资产管理',
    url: 'https://lingoapp.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 589,
    category: '设计工具',
    title: 'Supernova',
    description: '创建系统和文档',
    url: 'https://supernova.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 590,
    category: '设计工具',
    title: 'Cavalry',
    description: '2D 动效软件',
    url: 'https://cavalry.scenegate.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 591,
    category: '设计工具',
    title: 'Plasmic',
    description: '可视觉化构建工具',
    url: 'https://plasmic.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 592,
    category: '设计工具',
    title: 'Penpot',
    description: '开源设计创作工具',
    url: 'https://penpot.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 593,
    category: '设计工具',
    title: 'Milanote',
    description: '素材收集板',
    url: 'https://milanote.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 594,
    category: '设计工具',
    title: 'Axhub',
    description: 'Axure 原型库与协作',
    url: 'https://axhub.im',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#18A0FB', borderRadius: '4px', color: 'white' }}>AH</div>
  },
  {
    id: 595,
    category: '设计工具',
    title: '墨刀',
    description: '原型设计与协作',
    url: 'https://modao.cc',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>墨</div>
  },
  {
    id: 596,
    category: '设计工具',
    title: '摹客',
    description: '原型设计、标注',
    url: 'https://mockplus.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>摹</div>
  },
  {
    id: 597,
    category: '设计工具',
    title: '即时原型',
    description: '即时原型、设计',
    url: 'https://js.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>即</div>
  },
  {
    id: 598,
    category: '设计工具',
    title: '蓝湖',
    description: '产品设计协作平台',
    url: 'https://lanhuapp.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>蓝</div>
  },
  {
    id: 599,
    category: '设计工具',
    title: 'Moonvy 月兔',
    description: '设计资源管理与交付',
    url: 'https://moonvy.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>月</div>
  },
  {
    id: 600,
    category: '设计工具',
    title: 'Ceros Inspect',
    description: '设计交付工具',
    url: 'https://ceros.com/inspect',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#111', borderRadius: '4px', color: 'white' }}>CI</div>
  },
  {
    id: 601,
    category: '设计工具',
    title: 'Poke',
    description: '可交互原型工具',
    url: 'https://pokelabs.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 602,
    category: '设计工具',
    title: 'Zeplin',
    description: '设计交付协作',
    url: 'https://zeplin.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>Z</div>
  },
  {
    id: 603,
    category: '设计工具',
    title: 'Imgcook',
    description: '设计稿转代码',
    url: 'https://imgcook.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>I</div>
  },
  {
    id: 604,
    category: '设计工具',
    title: 'Relay',
    description: '动画设计转代码',
    url: 'https://relay.prototypr.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 605,
    category: '设计工具',
    title: 'Master Go',
    description: '在线设计协作工具',
    url: 'https://mastergo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>MG</div>
  },
  {
    id: 606,
    category: '设计工具',
    title: 'CoDesign',
    description: '腾讯设计协作平台',
    url: 'https://codesign.qq.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#12B7F5', borderRadius: '4px', color: 'white' }}>CD</div>
  },
  {
    id: 607,
    category: '设计工具',
    title: 'Pixso',
    description: '腾讯设计协作平台',
    url: 'https://pixso.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 608,
    category: '设计工具',
    title: 'Spline',
    description: '轻量化 3D 工具',
    url: 'https://spline.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 609,
    category: '设计工具',
    title: 'Photopea',
    description: '设计文件格式支持',
    url: 'https://photopea.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 610,
    category: '设计工具',
    title: 'Standards',
    description: '在线品牌管理',
    url: 'https://standards.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 611,
    category: '设计工具',
    title: '在线 PS',
    description: 'PS 官方在线版',
    url: 'https://photoshop.adobe.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF3366', borderRadius: '4px', color: 'white' }}>PS</div>
  },
  {
    id: 612,
    category: '设计工具',
    title: 'SVGgator',
    description: '制作 SVG 动画',
    url: 'https://svgator.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>SVG</div>
  },
  {
    id: 613,
    category: '设计工具',
    title: 'Checklist Design',
    description: '在线检查，检验你的设计',
    url: 'https://checklist.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>✓</div>
  },
  {
    id: 614,
    category: '设计工具',
    title: 'UI Checklist',
    description: '在线检查，检验你的设计',
    url: 'https://uichecklist.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>UI</div>
  },
  {
    id: 615,
    category: '设计工具',
    title: 'MagicPattern',
    description: '编辑图案纹理',
    url: 'https://magicpattern.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>MP</div>
  },
  {
    id: 616,
    category: '设计工具',
    title: 'Glassmorphism',
    description: '制作玻璃拟态',
    url: 'https://glassmorphism.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 617,
    category: '设计工具',
    title: 'Icograms Designer',
    description: '在线 2.5D 插图绘制',
    url: 'https://icograms.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>I</div>
  },
  {
    id: 618,
    category: '设计工具',
    title: 'Grabient',
    description: '创建渐变渐变色',
    url: 'https://grabient.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 619,
    category: '设计工具',
    title: 'Mesh Gradients',
    description: '在线网格渐变生成',
    url: 'https://meshgradient.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>MG</div>
  },
  {
    id: 620,
    category: '设计工具',
    title: 'Porzu',
    description: '输入关键词生成图标创意',
    url: 'https://porzu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 621,
    category: '设计工具',
    title: 'Superhuman',
    description: '绘制 3D 人脸',
    url: 'https://superhuman.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 622,
    category: '设计工具',
    title: 'Transpic',
    description: '图片设计透明边框网页',
    url: 'https://transpic.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 623,
    category: '设计工具',
    title: '堆友',
    description: '绘制 3D 场景、头像',
    url: 'https://dui.qq.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#12B7F5', borderRadius: '4px', color: 'white' }}>堆</div>
  },
  {
    id: 624,
    category: '设计工具',
    title: 'Icon Maker',
    description: '轻松制作 App Icon',
    url: 'https://iconmaker.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>I</div>
  },
  {
    id: 625,
    category: '设计工具',
    title: 'Drafta',
    description: '上传设计，分享好友',
    url: 'https://drafta.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 626,
    category: '设计工具',
    title: 'Quant UX',
    description: '交互原型 AI 测试',
    url: 'https://quantux.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>Q</div>
  },
  {
    id: 627,
    category: '设计工具',
    title: 'Octopus',
    description: '动态页面预览器',
    url: 'https://octopus.do',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>O</div>
  },
  {
    id: 628,
    category: '设计工具',
    title: 'Rive',
    description: '矢量动画编辑工具',
    url: 'https://rive.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 629,
    category: '设计工具',
    title: 'Jitter',
    description: '时间轴动画工具',
    url: 'https://jitter.video',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>J</div>
  },
  {
    id: 630,
    category: '设计工具',
    title: 'FigMayo',
    description: '从 Figma 发布构建设计系统',
    url: 'https://figmayo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F24E1E', borderRadius: '4px', color: 'white' }}>FM</div>
  },
  {
    id: 631,
    category: '设计工具',
    title: 'Diagram',
    description: 'Figma AI 工具',
    url: 'https://diagram.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 632,
    category: '设计工具',
    title: 'Screen Sizes',
    description: '电子设备屏幕尺寸设计',
    url: 'https://screensiz.es',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 633,
    category: '设计工具',
    title: 'Endless Tools',
    description: '免费 3D 设计工具',
    url: 'https://endless.tools',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>ET</div>
  },
  {
    id: 634,
    category: '设计工具',
    title: 'Vector to 3D',
    description: '矢量 3D 工具',
    url: 'https://vectortothreed.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>V3D</div>
  },
  {
    id: 635,
    category: '设计工具',
    title: 'Motiff',
    description: '编辑标识设计工具',
    url: 'https://motiff.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 636,
    category: '设计工具',
    title: 'MuseDAM',
    description: '设计素材管理',
    url: 'https://musedam.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>MD</div>
  },
  {
    id: 637,
    category: '设计工具',
    title: 'Pixcall',
    description: '设计素材管理',
    url: 'https://pixcall.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 638,
    category: '设计工具',
    title: 'Picee',
    description: '设计素材管理',
    url: 'https://picee.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 639,
    category: '设计工具',
    title: '奇客',
    description: '设计素材管理',
    url: 'https://qike.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>奇</div>
  },
  {
    id: 640,
    category: '设计工具',
    title: 'Billfish',
    description: '设计素材管理',
    url: 'https://billfish.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>B</div>
  },
  {
    id: 641,
    category: '设计工具',
    title: 'Lottielab',
    description: '免费编辑 Lottie 动效',
    url: 'https://lottielab.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 642,
    category: '设计工具',
    title: 'ffffuel',
    description: 'SVG 渐变纹理背景生成',
    url: 'https://ffffuel.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 643,
    category: '设计工具',
    title: 'SVG Pattern Builder',
    description: 'SVG 图案生成器',
    url: 'https://www.svgpatternbuilder.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>SPB</div>
  },
  {
    id: 644,
    category: '设计工具',
    title: 'RELaAAY',
    description: '万兴设计工具资源',
    url: 'https://relay.wondershare.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 645,
    category: '设计工具',
    title: 'brand.ai',
    description: 'AI 制作品牌网站',
    url: 'https://brand.ai',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#111', borderRadius: '4px', color: 'white' }}>BA</div>
  },
  {
    id: 646,
    category: '设计工具',
    title: 'Tiler',
    description: '在线生成 2.5D 插画',
    url: 'https://tiler.so',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 647,
    category: '设计工具',
    title: 'SVG halftone',
    description: 'halftone 效果生成工具',
    url: 'https://svg-halftone.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>SH</div>
  },
  // Figma插件分类
  {
    id: 648,
    category: 'Figma插件',
    title: 'Figma Plugin',
    description: 'Figma 插件库',
    url: 'https://figma.com/plugins',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F24E1E', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 649,
    category: 'Figma插件',
    title: 'figmaEX',
    description: '月神出品，Figma 高级插件',
    url: 'https://figma.com/community/plugin/733064994423550479/FigmaEX',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>EX</div>
  },
  {
    id: 650,
    category: 'Figma插件',
    title: '插件推荐',
    description: '插件推荐',
    url: 'https://figma.com/community/plugins',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>推</div>
  },
  {
    id: 651,
    category: 'Figma插件',
    title: 'Figicon',
    description: '2200+ 精选图标',
    url: 'https://figma.com/community/plugin/748003945047818515/Figicon',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>FI</div>
  },
  {
    id: 652,
    category: 'Figma插件',
    title: 'RPB',
    description: '一键调整所有页面背景色',
    url: 'https://figma.com/community/plugin/736043082378667541/Remove-Page-Background',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>RPB</div>
  },
  {
    id: 653,
    category: 'Figma插件',
    title: 'Esometric',
    description: '绘制 2.5D 图',
    url: 'https://figma.com/community/plugin/738736732513855830/Isometric',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>ISO</div>
  },
  {
    id: 654,
    category: 'Figma插件',
    title: 'Oblique',
    description: '绘制 2.5D 图',
    url: 'https://figma.com/community/plugin/733475651742458755/Oblique',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>O</div>
  },
  {
    id: 655,
    category: 'Figma插件',
    title: 'Warp It',
    description: '文字变形',
    url: 'https://figma.com/community/plugin/738736732513855830/Warp-It',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>W</div>
  },
  {
    id: 656,
    category: 'Figma插件',
    title: 'Emboss lines',
    description: '创造浮雕质感图形',
    url: 'https://figma.com/community/plugin/738736732513855830/Emboss-Lines',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>E</div>
  },
  {
    id: 657,
    category: 'Figma插件',
    title: 'Iso+',
    description: '轴测绘图，平面变 3D',
    url: 'https://figma.com/community/plugin/738736732513855830/Iso',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>I+</div>
  },
  {
    id: 658,
    category: 'Figma插件',
    title: 'Skew To Figma',
    description: '倾斜元素或文本',
    url: 'https://figma.com/community/plugin/738736732513855830/Skew-To-Figma',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>STF</div>
  },
  {
    id: 659,
    category: 'Figma插件',
    title: 'Skew Skew',
    description: '倾斜元素或文本',
    url: 'https://figma.com/community/plugin/738736732513855830/Skew-Skew',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>SS</div>
  },
  {
    id: 660,
    category: 'Figma插件',
    title: 'File Thumbnails Generator',
    description: '物文件封面图',
    url: 'https://figma.com/community/plugin/738736732513855830/File-Thumbnails-Generator',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>FT</div>
  },
  {
    id: 661,
    category: 'Figma插件',
    title: 'Shapes 3D',
    description: '制作图表 3D 效果',
    url: 'https://figma.com/community/plugin/738736732513855830/Shapes-3D',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>3D</div>
  },
  {
    id: 662,
    category: 'Figma插件',
    title: 'Figment.so',
    description: '从 Figma 生成网站',
    url: 'https://figma.com/community/plugin/738736732513855830/Figment',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 663,
    category: 'Figma插件',
    title: 'Tidy up',
    description: '快速整理设计稿',
    url: 'https://figma.com/community/plugin/738736732513855830/Tidy-Up',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 664,
    category: 'Figma插件',
    title: 'Pixels',
    description: '图片实现马赛克',
    url: 'https://figma.com/community/plugin/738736732513855830/Pixels',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 665,
    category: 'Figma插件',
    title: 'BlendingMe',
    description: '适合做纹理混合插件',
    url: 'https://figma.com/community/plugin/738736732513855830/BlendingMe',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>BM</div>
  },
  {
    id: 666,
    category: 'Figma插件',
    title: 'Vector Points',
    description: '调整点线和贝塞尔手柄',
    url: 'https://figma.com/community/plugin/738736732513855830/Vector-Points',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>VP</div>
  },
  {
    id: 667,
    category: 'Figma插件',
    title: 'Supa Palette',
    description: '生成色阶',
    url: 'https://figma.com/community/plugin/738736732513855830/Supa-Palette',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>SP</div>
  },
  {
    id: 668,
    category: 'Figma插件',
    title: 'Skew',
    description: '文字倾斜',
    url: 'https://figma.com/community/plugin/738736732513855830/Skew',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 669,
    category: 'Figma插件',
    title: 'Fast isometric',
    description: '倾斜工具，制作透视图',
    url: 'https://figma.com/community/plugin/738736732513855830/Fast-Isometric',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>FI</div>
  },
  {
    id: 670,
    category: 'Figma插件',
    title: 'Deck',
    description: '文件转 PPT',
    url: 'https://figma.com/community/plugin/738736732513855830/Deck',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 671,
    category: 'Figma插件',
    title: 'Humation',
    description: '隐藏的线框画布',
    url: 'https://figma.com/community/plugin/738736732513855830/Humation',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>H</div>
  },
  {
    id: 672,
    category: 'Figma插件',
    title: 'Walkthrough',
    description: '快速创建演示设计稿',
    url: 'https://figma.com/community/plugin/738736732513855830/Walkthrough',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>W</div>
  },
  {
    id: 673,
    category: 'Figma插件',
    title: 'Color Generator',
    description: '调色板生成',
    url: 'https://figma.com/community/plugin/738736732513855830/Color-Generator',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>CG</div>
  },
  {
    id: 674,
    category: 'Figma插件',
    title: 'Mockup',
    description: '样机',
    url: 'https://figma.com/community/plugin/738736732513855830/Mockup',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 675,
    category: 'Figma插件',
    title: 'Vector to 3D',
    description: '轻量化 3D 工具',
    url: 'https://figma.com/community/plugin/738736732513855830/Vector-to-3D',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>V3D</div>
  },
  {
    id: 676,
    category: 'Figma插件',
    title: 'AnimiX - UI animation',
    description: '创建高级关键帧动画',
    url: 'https://figma.com/community/plugin/738736732513855830/AnimiX',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>AX</div>
  },
  {
    id: 677,
    category: 'Figma插件',
    title: 'Dots on Vertices',
    description: '转换所有顶点为点',
    url: 'https://figma.com/community/plugin/738736732513855830/Dots-on-Vertices',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>DV</div>
  },
  {
    id: 678,
    category: 'Figma插件',
    title: 'Confetti Genie',
    description: '彩纸飘落',
    url: 'https://figma.com/community/plugin/738736732513855830/Confetti-Genie',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>CG</div>
  },
  {
    id: 679,
    category: 'Figma插件',
    title: 'Confetti',
    description: '彩纸飘落',
    url: 'https://figma.com/community/plugin/738736732513855830/Confetti',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 680,
    category: 'Figma插件',
    title: 'Noise & Texture',
    description: '噪点',
    url: 'https://figma.com/community/plugin/738736732513855830/Noise-Texture',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>NT</div>
  },
  {
    id: 681,
    category: 'Figma插件',
    title: 'Builder.io',
    description: '网页零代码设计',
    url: 'https://figma.com/community/plugin/738736732513855830/Builder',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>B</div>
  },
  {
    id: 682,
    category: 'Figma插件',
    title: 'Image Tracer',
    description: '位图转矢量图',
    url: 'https://figma.com/community/plugin/738736732513855830/Image-Tracer',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>IT</div>
  },
  {
    id: 683,
    category: 'Figma插件',
    title: 'MixFonts',
    description: '字体混合',
    url: 'https://figma.com/community/plugin/738736732513855830/MixFonts',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>MF</div>
  },
  {
    id: 684,
    category: 'Figma插件',
    title: 'Similayer',
    description: '强大的图层选择工具',
    url: 'https://figma.com/community/plugin/738736732513855830/Similayer',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 685,
    category: 'Figma插件',
    title: 'Automator',
    description: '执行自动化任务',
    url: 'https://figma.com/community/plugin/738736732513855830/Automator',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 686,
    category: 'Figma插件',
    title: 'Autoflow',
    description: '自动流程图',
    url: 'https://figma.com/community/plugin/738736732513855830/Autoflow',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>AF</div>
  },
  {
    id: 687,
    category: 'Figma插件',
    title: 'Generator',
    description: '节点生成内容、图像等',
    url: 'https://figma.com/community/plugin/738736732513855830/Generator',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 688,
    category: 'Figma插件',
    title: 'AutoGrid',
    description: '快速创建网格',
    url: 'https://figma.com/community/plugin/738736732513855830/AutoGrid',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>AG</div>
  },
  {
    id: 689,
    category: 'Figma插件',
    title: 'Figma Section',
    description: '设计稿的分区块',
    url: 'https://figma.com/community/plugin/738736732513855830/Figma-Section',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>FS</div>
  },
  {
    id: 690,
    category: 'Figma插件',
    title: 'Wireframer',
    description: '画框快速',
    url: 'https://figma.com/community/plugin/738736732513855830/Wireframer',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>W</div>
  },
  {
    id: 691,
    category: 'Figma插件',
    title: 'Tokens Studio',
    description: 'Tokens 管理',
    url: 'https://figma.com/community/plugin/738736732513855830/Tokens-Studio',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>TS</div>
  },
  {
    id: 692,
    category: 'Figma插件',
    title: 'Mesh Gradient',
    description: '制作渐变色效果',
    url: 'https://figma.com/community/plugin/738736732513855830/Mesh-Gradient',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>MG</div>
  },
  {
    id: 693,
    category: 'Figma插件',
    title: 'Property Randomizer',
    description: '随机化目标多个属性',
    url: 'https://figma.com/community/plugin/738736732513855830/Property-Randomizer',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>PR</div>
  },
  {
    id: 694,
    category: 'Figma插件',
    title: 'PixCut BG Remover',
    description: '万兴抠图',
    url: 'https://figma.com/community/plugin/738736732513855830/PixCut-BG-Remover',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>PCB</div>
  },
  {
    id: 695,
    category: 'Figma插件',
    title: 'EightShapes Specs',
    description: '生成组件说明文档',
    url: 'https://figma.com/community/plugin/738736732513855830/EightShapes-Specs',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>ES</div>
  },
  {
    id: 696,
    category: 'Figma插件',
    title: 'Detavizer',
    description: '创建视图切换效果',
    url: 'https://figma.com/community/plugin/738736732513855830/Detavizer',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 697,
    category: 'Figma插件',
    title: 'Retextifier',
    description: '快速填充多次文字',
    url: 'https://figma.com/community/plugin/738736732513855830/Retextifier',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 698,
    category: 'Figma插件',
    title: 'Add numbers to texts',
    description: '为文本框号码排序',
    url: 'https://figma.com/community/plugin/738736732513855830/Add-numbers-to-texts',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>ANT</div>
  },
  {
    id: 699,
    category: 'Figma插件',
    title: 'WaveMe',
    description: '随心所动创建波浪线',
    url: 'https://figma.com/community/plugin/738736732513855830/WaveMe',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>WM</div>
  },
  {
    id: 700,
    category: 'Figma插件',
    title: 'Progressive Blur',
    description: '渐进式模糊',
    url: 'https://figma.com/community/plugin/738736732513855830/Progressive-Blur',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>PB</div>
  },
  {
    id: 701,
    category: 'Figma插件',
    title: 'Mandala Maker',
    description: '绘制陀罗罗图案',
    url: 'https://figma.com/community/plugin/738736732513855830/Mandala-Maker',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>MM</div>
  },
  {
    id: 702,
    category: 'Figma插件',
    title: 'Layer Counter',
    description: '统计层级整理图层数量',
    url: 'https://figma.com/community/plugin/738736732513855830/Layer-Counter',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>LC</div>
  },
  {
    id: 703,
    category: 'Figma插件',
    title: 'Easy Watermark',
    description: '创建水印',
    url: 'https://figma.com/community/plugin/738736732513855830/Easy-Watermark',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>EW</div>
  },
  {
    id: 704,
    category: 'Figma插件',
    title: 'Remove BG',
    description: '自动抠图',
    url: 'https://figma.com/community/plugin/738736732513855830/Remove-BG',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>RB</div>
  },
  {
    id: 705,
    category: 'Figma插件',
    title: 'ARC',
    description: '制作文字环绕效果',
    url: 'https://figma.com/community/plugin/738736732513855830/ARC',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 706,
    category: 'Figma插件',
    title: 'HLFTN',
    description: '生成霓虹风格效果',
    url: 'https://figma.com/community/plugin/738736732513855830/HLFTN',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>H</div>
  },
  {
    id: 707,
    category: 'Figma插件',
    title: 'Glow',
    description: '添加发光效果',
    url: 'https://figma.com/community/plugin/738736732513855830/Glow',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 708,
    category: 'Figma插件',
    title: 'Noisy Gradients',
    description: '噪点渐变',
    url: 'https://figma.com/community/plugin/738736732513855830/Noisy-Gradients',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>NG</div>
  },
  {
    id: 709,
    category: 'Figma插件',
    title: 'SVG Noise',
    description: '噪点粒子',
    url: 'https://figma.com/community/plugin/738736732513855830/SVG-Noise',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>SN</div>
  },
  {
    id: 710,
    category: 'Figma插件',
    title: 'Pixel Art Generator',
    description: '绘制像素风格图像',
    url: 'https://figma.com/community/plugin/738736732513855830/Pixel-Art-Generator',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>PAG</div>
  },
  {
    id: 711,
    category: 'Figma插件',
    title: 'Bgwrap',
    description: '一键贴面',
    url: 'https://figma.com/community/plugin/738736732513855830/Bgwrap',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>BW</div>
  },
  {
    id: 712,
    category: 'Figma插件',
    title: 'Pointillism',
    description: '为图片创建喷点',
    url: 'https://figma.com/community/plugin/738736732513855830/Pointillism',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 713,
    category: 'Figma插件',
    title: 'vga asciicore.exe',
    description: 'ASCII 图像生成',
    url: 'https://figma.com/community/plugin/738736732513855830/ASCII-Generator',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>ASCII</div>
  },
  {
    id: 714,
    category: 'Figma插件',
    title: 'Curve Text',
    description: '文字环绕',
    url: 'https://figma.com/community/plugin/738736732513855830/Curve-Text',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>CT</div>
  },
  {
    id: 715,
    category: 'Figma插件',
    title: 'vga blurrific.exe',
    description: '文字动态模糊',
    url: 'https://figma.com/community/plugin/738736732513855830/Blurrific',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>B</div>
  },
  {
    id: 716,
    category: 'Figma插件',
    title: 'Simple 3D',
    description: '矢量转 2.5D-3D 图形',
    url: 'https://figma.com/community/plugin/738736732513855830/Simple-3D',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>S3D</div>
  },
  {
    id: 717,
    category: 'Figma插件',
    title: 'Codia AI Design',
    description: '图片转分层文件',
    url: 'https://figma.com/community/plugin/738736732513855830/Codia-AI-Design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>CAI</div>
  },
  // 建站工具分类
  {
    id: 718,
    category: '建站工具',
    title: '万网',
    description: '阿里云建站合作用',
    url: 'https://wanwang.aliyun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>万</div>
  },
  {
    id: 719,
    category: '建站工具',
    title: 'Semplice',
    description: '建站工具',
    url: 'https://semplice.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 720,
    category: '建站工具',
    title: 'Vercel',
    description: '知名建站工具',
    url: 'https://vercel.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000', borderRadius: '4px', color: 'white' }}>V</div>
  },
  {
    id: 721,
    category: '建站工具',
    title: 'Ghost',
    description: '偏向内容型建站工具',
    url: 'https://ghost.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 722,
    category: '建站工具',
    title: 'Gatsby',
    description: '建站工具',
    url: 'https://gatsbyjs.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 723,
    category: '建站工具',
    title: 'Portfoliobox',
    description: '设计师作品展示站',
    url: 'https://portfoliobox.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 724,
    category: '建站工具',
    title: 'noto.so',
    description: '将 Notion 转为网站',
    url: 'https://noto.so',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>N</div>
  },
  {
    id: 725,
    category: '建站工具',
    title: 'Popsy',
    description: '将 Notion 转为网站',
    url: 'https://popsy.co',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 726,
    category: '建站工具',
    title: 'FeatherSo',
    description: '将 Notion 转为网站',
    url: 'https://feather.so',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 727,
    category: '建站工具',
    title: 'Dora',
    description: '无代码保障网站',
    url: 'https://dora.run',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 728,
    category: '建站工具',
    title: 'Webstudio',
    description: '开源建站工具',
    url: 'https://webstudio.is',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>W</div>
  },
  {
    id: 729,
    category: '建站工具',
    title: 'Google Site',
    description: '谷歌建站工具',
    url: 'https://sites.google.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4285F4', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 730,
    category: '建站工具',
    title: '小飞页',
    description: '轻松快速建站',
    url: 'https://xiaofeiye.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>飞</div>
  },
  {
    id: 731,
    category: '建站工具',
    title: 'Designfolio',
    description: '快速生成作品集站',
    url: 'https://designfolio.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 732,
    category: '建站工具',
    title: 'EdgeOne',
    description: '腾讯、CDN 网站加速工具',
    url: 'https://edgeone.qq.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#12B7F5', borderRadius: '4px', color: 'white' }}>E</div>
  },
  {
    id: 733,
    category: '建站工具',
    title: 'PeachWeb',
    description: '无代码创建 3D 网站',
    url: 'https://peachweb.dev',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 734,
    category: '建站工具',
    title: 'ASOTools',
    description: 'App 分析工具',
    url: 'https://asotools.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>ASO</div>
  },
  {
    id: 735,
    category: '建站工具',
    title: 'SimilarWeb',
    description: '分析任何网站',
    url: 'https://similarweb.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 736,
    category: '建站工具',
    title: 'Mixpanel',
    description: '用户产品深度分析',
    url: 'https://mixpanel.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 737,
    category: '建站工具',
    title: 'GrowingIO',
    description: '增长数据分析平台',
    url: 'https://growingio.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 738,
    category: '建站工具',
    title: '神策数据',
    description: '用户数据建设分析平台',
    url: 'https://sensorsdata.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>神</div>
  },
  {
    id: 739,
    category: '建站工具',
    title: '顶呱丁',
    description: '小型活动数据分析',
    url: 'https://dingguading.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>顶</div>
  },
  {
    id: 740,
    category: '建站工具',
    title: 'Neurons',
    description: '网站预测测试',
    url: 'https://neuronsinc.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>N</div>
  },
  {
    id: 741,
    category: '建站工具',
    title: 'Attention Insight',
    description: 'Heatmaps 网站眼动测试',
    url: 'https://attentioninsight.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>AI</div>
  },
  {
    id: 742,
    category: '建站工具',
    title: 'Microsoft Clarity',
    description: '网站用户行为分析',
    url: 'https://clarity.microsoft.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0078D4', borderRadius: '4px', color: 'white' }}>MC</div>
  },
  {
    id: 743,
    category: '建站工具',
    title: '百度统计',
    description: '百度中文网站流量分析平台',
    url: 'https://tongji.baidu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3178C6', borderRadius: '4px', color: 'white' }}>百</div>
  },
  {
    id: 744,
    category: '建站工具',
    title: '浩客',
    description: '网站用户体验分析平台',
    url: 'https://haoke.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>浩</div>
  },
  {
    id: 745,
    category: '建站工具',
    title: 'MiScraper',
    description: '网页数据抓取',
    url: 'https://miscraper.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>MS</div>
  },
  {
    id: 746,
    category: '趣味站点',
    title: '软媒论坛',
    description: '国内较早的大论坛',
    url: 'https://bbs.ruanmei.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>软</div>
  },
  {
    id: 747,
    category: '趣味站点',
    title: 'iFixit',
    description: '免费维修手册',
    url: 'https://ifixit.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>iF</div>
  },
  {
    id: 748,
    category: '趣味站点',
    title: '小林 Coding',
    description: '图形计算编程网站',
    url: 'https://coderlin.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>林</div>
  },
  {
    id: 749,
    category: '趣味站点',
    title: 'PixelOver',
    description: '像素工具',
    url: 'https://pixelover.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 750,
    category: '趣味站点',
    title: 'Pixilart',
    description: '像素工具',
    url: 'https://pixilart.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>Px</div>
  },
  {
    id: 751,
    category: '趣味站点',
    title: 'MagicaVoxel',
    description: '像素工具',
    url: 'https://ephtracy.github.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#673AB7', borderRadius: '4px', color: 'white' }}>MV</div>
  },
  {
    id: 752,
    category: '趣味站点',
    title: 'Dreams Book',
    description: '城市/建筑生成器',
    url: 'https://dreamsbook.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5722', borderRadius: '4px', color: 'white' }}>DB</div>
  },
  {
    id: 753,
    category: '趣味站点',
    title: 'tryEmoji',
    description: '将emoji艺术化',
    url: 'https://tryemoji.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>E</div>
  },
  {
    id: 754,
    category: '趣味站点',
    title: 'Stereogram Workshop',
    description: '隐藏3D图片',
    url: 'https://stereogramworkshop.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3F51B5', borderRadius: '4px', color: 'white' }}>SW</div>
  },
  {
    id: 755,
    category: '趣味站点',
    title: 'Easy Stereogram Builder',
    description: '在线生成隐藏3D图',
    url: 'https://easystereogrambuilder.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00BCD4', borderRadius: '4px', color: 'white' }}>ESB</div>
  },
  {
    id: 756,
    category: '趣味站点',
    title: 'PhET',
    description: '互动式物理模拟学习平台',
    url: 'https://phet.colorado.edu',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>Ph</div>
  },
  {
    id: 757,
    category: '趣味站点',
    title: 'Radio Garden',
    description: '全球在线收音机',
    url: 'https://radio.garden',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>RG</div>
  },
  {
    id: 758,
    category: '趣味站点',
    title: 'TV Garden',
    description: '全球电视台直播',
    url: 'https://tvgarden.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5722', borderRadius: '4px', color: 'white' }}>TV</div>
  },
  {
    id: 759,
    category: '趣味站点',
    title: 'LKs',
    description: '免费图标网站',
    url: 'https://lks.design',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>LK</div>
  },
  {
    id: 760,
    category: '趣味站点',
    title: 'YUME 梦乡',
    description: '分享你的梦',
    url: 'https://yume.dreams',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>梦</div>
  },
  {
    id: 761,
    category: '趣味站点',
    title: 'slow roads',
    description: '玩一些驾驶游戏',
    url: 'https://slowroads.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>SR</div>
  },
  {
    id: 762,
    category: '趣味站点',
    title: 'Tiny humans',
    description: '沙盒小人',
    url: 'https://tinyhumans.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>TH</div>
  },
  {
    id: 763,
    category: '趣味站点',
    title: 'Little Big City',
    description: '城市地图生成器',
    url: 'https://littlebigcity.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3F51B5', borderRadius: '4px', color: 'white' }}>LBC</div>
  },
  {
    id: 764,
    category: '趣味站点',
    title: 'Internet Archive',
    description: '互联网档案馆',
    url: 'https://archive.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00BCD4', borderRadius: '4px', color: 'white' }}>IA</div>
  },
  {
    id: 765,
    category: '趣味站点',
    title: '3D Map Generator',
    description: '3d随机生成器',
    url: 'https://3dmapgenerator.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>3D</div>
  },
  {
    id: 766,
    category: '趣味站点',
    title: 'City Roads',
    description: '开始城市道路规划',
    url: 'https://cityroads.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#673AB7', borderRadius: '4px', color: 'white' }}>CR</div>
  },
  {
    id: 767,
    category: '趣味站点',
    title: 'CSS Buttons',
    description: '各种按钮样式预览网站',
    url: 'https://cssbuttons.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>CSS</div>
  },
  {
    id: 768,
    category: '趣味站点',
    title: '书格',
    description: '打开古籍免费阅读',
    url: 'https://shuge.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5722', borderRadius: '4px', color: 'white' }}>书</div>
  },
  {
    id: 769,
    category: '趣味站点',
    title: '代码点错',
    description: '在线代码崩溃晾干平台',
    url: 'https://codepen.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>代</div>
  },
  {
    id: 770,
    category: '趣味站点',
    title: '语后乐园',
    description: '心灵疗愈社交空间',
    url: 'https://yuhou.land',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>语</div>
  },
  {
    id: 771,
    category: '趣味站点',
    title: '秘密花园',
    description: '1999年创立的网站',
    url: 'https://secretgarden.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>秘</div>
  },
  {
    id: 772,
    category: '趣味站点',
    title: 'Nomadic Tribe',
    description: '玩家式 WebGL 互动体验',
    url: 'https://nomadictribe.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>NT</div>
  },
  {
    id: 773,
    category: '趣味站点',
    title: 'ASCII Art Archive',
    description: 'ASCII 图像艺术选集',
    url: 'https://asciiart.website',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3F51B5', borderRadius: '4px', color: 'white' }}>AA</div>
  },
  {
    id: 774,
    category: '趣味站点',
    title: '中国华服',
    description: '中国素称衣冠上国平台',
    url: 'https://huafu.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>华</div>
  },
  {
    id: 775,
    category: '趣味站点',
    title: 'Car Design History',
    description: '汽车设计历史',
    url: 'https://cardesignhistory.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00BCD4', borderRadius: '4px', color: 'white' }}>CDH</div>
  },
  {
    id: 776,
    category: '炫酷网站',
    title: 'UNVEIL',
    description: '丝滑渐变的图片展示',
    url: 'https://unveil.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#673AB7', borderRadius: '4px', color: 'white' }}>U</div>
  },
  {
    id: 777,
    category: '炫酷网站',
    title: 'Space',
    description: '易用、酷炫动效',
    url: 'https://space.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 778,
    category: '炫酷网站',
    title: 'Huly',
    description: '光影、质感',
    url: 'https://huly.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>H</div>
  },
  {
    id: 779,
    category: '炫酷网站',
    title: 'Augen',
    description: '细节、精致',
    url: 'https://augen.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 780,
    category: '炫酷网站',
    title: 're:all',
    description: '天色、解放、动效',
    url: 'https://reall.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>re</div>
  },
  {
    id: 781,
    category: '炫酷网站',
    title: 'Art Journal',
    description: '图片收录有质有距',
    url: 'https://artjournal.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>AJ</div>
  },
  {
    id: 782,
    category: '炫酷网站',
    title: 'Antimetal',
    description: '灰色、科技、细节',
    url: 'https://antimetal.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9E9E9E', borderRadius: '4px', color: 'white' }}>AM</div>
  },
  {
    id: 783,
    category: '炫酷网站',
    title: 'Cycle',
    description: '亮灰、科技',
    url: 'https://cycle.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#607D8B', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 784,
    category: '炫酷网站',
    title: 'Blackalgo',
    description: '暗黑、科技、质感',
    url: 'https://blackalgo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#212121', borderRadius: '4px', color: 'white' }}>BA</div>
  },
  {
    id: 785,
    category: '炫酷网站',
    title: 'Orizon',
    description: '流动特效、微动画',
    url: 'https://orizon.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00BCD4', borderRadius: '4px', color: 'white' }}>O</div>
  },
  {
    id: 786,
    category: '炫酷网站',
    title: 'Five Pathways',
    description: '清爽风',
    url: 'https://fivepathways.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#8BC34A', borderRadius: '4px', color: 'white' }}>5P</div>
  },
  {
    id: 787,
    category: '炫酷网站',
    title: 'UPTOOK',
    description: '现代化标准网页',
    url: 'https://uptook.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5722', borderRadius: '4px', color: 'white' }}>UP</div>
  },
  {
    id: 788,
    category: '炫酷网站',
    title: 'poolside',
    description: '代码视觉风',
    url: 'https://poolside.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2962FF', borderRadius: '4px', color: 'white' }}>PS</div>
  },
  {
    id: 789,
    category: '炫酷网站',
    title: 'Postable',
    description: '现代化标准网页',
    url: 'https://postable.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 790,
    category: '炫酷网站',
    title: 'appfire',
    description: '质感纸张玻璃',
    url: 'https://appfire.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3F51B5', borderRadius: '4px', color: 'white' }}>AF</div>
  },
  {
    id: 791,
    category: '炫酷网站',
    title: 'Onlook',
    description: '雕塑质感轮廓',
    url: 'https://onlook.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#795548', borderRadius: '4px', color: 'white' }}>On</div>
  },
  {
    id: 792,
    category: '炫酷网站',
    title: 'Headroom',
    description: '充满艺术气息',
    url: 'https://headroom.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#673AB7', borderRadius: '4px', color: 'white' }}>HR</div>
  },
  {
    id: 793,
    category: '炫酷网站',
    title: 'Unicorn',
    description: '暗黑型酷风格',
    url: 'https://unicorn.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>U</div>
  },
  {
    id: 794,
    category: '炫酷网站',
    title: 'The Sight',
    description: '暗黑质感特效',
    url: 'https://thesight.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#424242', borderRadius: '4px', color: 'white' }}>TS</div>
  },
  // 重新添加炫酷网站分类的卡片，确保category字段与Navigation.jsx中的分类名称完全匹配
  {
    id: 795,
    category: '炫酷网站',
    title: 'UNVEIL',
    description: '丝滑渐变的图片展示',
    url: 'https://unveil.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#673AB7', borderRadius: '4px', color: 'white' }}>U</div>
  },
  {
    id: 796,
    category: '炫酷网站',
    title: 'Space',
    description: '易用、炫酷动效',
    url: 'https://space.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 797,
    category: '炫酷网站',
    title: 'Huly',
    description: '光影、质感',
    url: 'https://huly.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>H</div>
  },
  {
    id: 798,
    category: '个人博客',
    title: 'Asorn',
    description: '我的超客',
    url: 'https://asorn.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#673AB7', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 799,
    category: '个人博客',
    title: 'Billui',
    description: '我的超客订阅',
    url: 'https://billui.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>B</div>
  },
  {
    id: 800,
    category: '个人博客',
    title: 'Cofolios',
    description: '设计/前端/信息',
    url: 'https://cofolios.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 801,
    category: '个人博客',
    title: '高金国，搞生活',
    description: '前端数据驱动的博客',
    url: 'https://gaojinguo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>高</div>
  },
  {
    id: 802,
    category: '个人博客',
    title: '左子城',
    description: '左子城的博客',
    url: 'https://zuozicheng.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>左</div>
  },
  {
    id: 803,
    category: '个人博客',
    title: 'Henry Heffernan',
    description: '把博客放在一台电脑里',
    url: 'https://henryheffernan.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>HH</div>
  },
  {
    id: 804,
    category: '个人博客',
    title: 'David',
    description: '前端 3D 风博客',
    url: 'https://david.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00BCD4', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 805,
    category: '个人博客',
    title: 'TreeFish',
    description: '内功心法·设计',
    url: 'https://treefish.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#8BC34A', borderRadius: '4px', color: 'white' }}>TF</div>
  },
  {
    id: 806,
    category: '个人博客',
    title: 'Runuo',
    description: '进行系统知识分享',
    url: 'https://runuo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5722', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 807,
    category: '个人博客',
    title: 'Jessa\'s Ramen',
    description: '3D 风个人博客',
    url: 'https://jessasramen.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3F51B5', borderRadius: '4px', color: 'white' }}>JR</div>
  },
  {
    id: 808,
    category: '个人博客',
    title: '笠语晨',
    description: 'Remixicon 作者',
    url: 'https://liyuchen.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#607D8B', borderRadius: '4px', color: 'white' }}>笠</div>
  },
  {
    id: 809,
    category: '个人博客',
    title: '哈尔的城堡',
    description: '背井离乡的前端博客',
    url: 'https://haerscastle.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#795548', borderRadius: '4px', color: 'white' }}>哈</div>
  },
  {
    id: 810,
    category: '个人博客',
    title: '龙虎榜守望者',
    description: '公众号设计师博客',
    url: 'https://longhubang.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#455A64', borderRadius: '4px', color: 'white' }}>龙</div>
  },
  {
    id: 811,
    category: '个人博客',
    title: 'colA',
    description: '一位 PM，工程师',
    url: 'https://cola.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>cA</div>
  },
  {
    id: 812,
    category: '个人博客',
    title: 'Hen\'',
    description: '自由职业者',
    url: 'https://hen.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9E9E9E', borderRadius: '4px', color: 'white' }}>H</div>
  },
  {
    id: 813,
    category: '个人博客',
    title: 'VI Ding',
    description: '社会设计研究者',
    url: 'https://viding.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>VD</div>
  },
  {
    id: 814,
    category: '个人博客',
    title: '李东',
    description: 'UI 设计/前端博客',
    url: 'https://lidong.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>李</div>
  },
  {
    id: 815,
    category: '个人博客',
    title: '齐迹飞',
    description: '新动效派，交互思维',
    url: 'https://qijifei.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>齐</div>
  },
  {
    id: 816,
    category: '个人博客',
    title: '利维',
    description: '利维的设计学习博客',
    url: 'https://liwei.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>利</div>
  },
  {
    id: 817,
    category: '个人博客',
    title: 'Wendy Gao',
    description: 'remixicon 开发和研究者',
    url: 'https://wendygao.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>WG</div>
  },
  {
    id: 818,
    category: '个人博客',
    title: 'TOM ZHAO',
    description: '光线设计/前端博客',
    url: 'https://tomzhao.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>TZ</div>
  },
  {
    id: 819,
    category: '个人博客',
    title: 'Fabrice Bellard',
    description: 'FFmpeg 开发者',
    url: 'https://bellard.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00BCD4', borderRadius: '4px', color: 'white' }}>FB</div>
  },
  {
    id: 820,
    category: '个人博客',
    title: 'Denis Abulinin',
    description: '产品设计师',
    url: 'https://denisabulinin.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#8BC34A', borderRadius: '4px', color: 'white' }}>DA</div>
  },
  {
    id: 821,
    category: '个人博客',
    title: 'FF Widgets',
    description: '一群 Flutter 开发者的社区',
    url: 'https://ffwidgets.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5722', borderRadius: '4px', color: 'white' }}>FF</div>
  },
  {
    id: 822,
    category: '个人博客',
    title: 'GarryUI',
    description: '高级设计师博客',
    url: 'https://garryui.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3F51B5', borderRadius: '4px', color: 'white' }}>GU</div>
  },
  {
    id: 823,
    category: '个人博客',
    title: 'Dhimas Putra',
    description: '产品设计师',
    url: 'https://dhimasputra.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#607D8B', borderRadius: '4px', color: 'white' }}>DP</div>
  },
  {
    id: 824,
    category: '个人博客',
    title: 'Pragadeeswaran',
    description: '一位资深 Flutter 前端架构师',
    url: 'https://pragadeeswaran.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#795548', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 825,
    category: '个人博客',
    title: 'Alec Babola',
    description: '页面内切博客',
    url: 'https://alecbabola.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#455A64', borderRadius: '4px', color: 'white' }}>AB</div>
  },
  {
    id: 826,
    category: '个人博客',
    title: '三秋十季',
    description: '用户体验设计师',
    url: 'https://sanqiushiji.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>三</div>
  },
  {
    id: 827,
    category: '个人博客',
    title: 'Enamo Studios',
    description: '很酷的交互设计工作室',
    url: 'https://enamostudios.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9E9E9E', borderRadius: '4px', color: 'white' }}>ES</div>
  },
  {
    id: 828,
    category: '个人博客',
    title: 'Mani',
    description: '一位 macOS 开发者博客',
    url: 'https://mani.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 829,
    category: '个人博客',
    title: 'Daily Remix',
    description: '作者为 Framer 放放教练',
    url: 'https://dailyremix.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>DR</div>
  },
  {
    id: 830,
    category: '个人博客',
    title: '小狗论坛',
    description: '《设计》分享博客',
    url: 'https://xiaogou.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>狗</div>
  },
  {
    id: 831,
    category: '个人博客',
    title: 'Arvin',
    description: '一位开麦的服务者',
    url: 'https://arvin.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 832,
    category: '个人博客',
    title: 'Max Martinez',
    description: '原型很酷的技术博客',
    url: 'https://maxmartinez.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>MM</div>
  },
  {
    id: 833,
    category: '个人博客',
    title: 'Ton Pixel',
    description: '设计师 Luke 的博客',
    url: 'https://tonpixel.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>TP</div>
  },
  {
    id: 834,
    category: '个人博客',
    title: 'Del Wang',
    description: '一位爱折腾的前端客',
    url: 'https://delwang.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00BCD4', borderRadius: '4px', color: 'white' }}>DW</div>
  },
  {
    id: 835,
    category: '个人博客',
    title: 'Rasmus',
    description: 'Figma 设计博客',
    url: 'https://rasmus.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#8BC34A', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 836,
    category: '个人博客',
    title: 'Michael Sommer',
    description: '惊艳的视效设计博客',
    url: 'https://michaelsommer.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5722', borderRadius: '4px', color: 'white' }}>MS</div>
  },
  {
    id: 837,
    category: '个人博客',
    title: 'Eloquent',
    description: '品牌、网页设计师',
    url: 'https://eloquent.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3F51B5', borderRadius: '4px', color: 'white' }}>E</div>
  },
  {
    id: 838,
    category: '个人博客',
    title: 'MD Studio',
    description: '追逐彩虹的马',
    url: 'https://mdstudio.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#607D8B', borderRadius: '4px', color: 'white' }}>MD</div>
  },
  {
    id: 839,
    category: '个人博客',
    title: '朽木なか',
    description: '日本秋叶原的平面设计师',
    url: 'https://kuchinaka.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#795548', borderRadius: '4px', color: 'white' }}>朽</div>
  },
  {
    id: 840,
    category: '个人博客',
    title: '荣雅虫',
    description: '日本秋叶原的平面设计师',
    url: 'https://rongyachong.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#455A64', borderRadius: '4px', color: 'white' }}>荣</div>
  },
  {
    id: 841,
    category: '个人博客',
    title: '计为',
    description: '日本秋叶原的线面设计师',
    url: 'https://jiwei.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>计</div>
  },
  {
    id: 842,
    category: '个人博客',
    title: 'LEGION',
    description: '一位全栈设计工程师',
    url: 'https://legion.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9E9E9E', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 843,
    category: '个人博客',
    title: 'JJ Ying',
    description: 'Anyways.FM 创始人',
    url: 'https://jjying.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>JJ</div>
  },
  {
    id: 844,
    category: '个人博客',
    title: 'Dine Creative Design',
    description: '国内不错的设计团队',
    url: 'https://dinecreative.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>DC</div>
  },
  {
    id: 845,
    category: '个人博客',
    title: 'Ricocc',
    description: '设计师 Rico 个人网站',
    url: 'https://ricocc.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 846,
    category: '个人博客',
    title: 'Xie Yonglin',
    description: '作者开发了很多有趣的东西',
    url: 'https://xieyonglin.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>XY</div>
  },
  {
    id: 847,
    category: '个人博客',
    title: 'realityy',
    description: '小工具开发爱好者',
    url: 'https://realityy.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 848,
    category: '软件工具',
    title: 'Switch Hosts',
    description: '编辑 Hosts',
    url: 'https://switchhosts.xyz',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>SH</div>
  },
  {
    id: 849,
    category: '软件工具',
    title: 'DaisyDisk',
    description: '分区分析磁盘占用',
    url: 'https://daisydiskapp.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>DD</div>
  },
  {
    id: 850,
    category: '软件工具',
    title: 'Avant Browser',
    description: '一款浏览器',
    url: 'https://avantbrowser.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>AB</div>
  },
  {
    id: 851,
    category: '软件工具',
    title: 'Arc',
    description: '一款美观历史的浏览器',
    url: 'https://arc.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 852,
    category: '软件工具',
    title: 'Mac Family Tree',
    description: '家谱制作工具',
    url: 'https://macfamilytree.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>MFT</div>
  },
  {
    id: 853,
    category: '软件工具',
    title: 'IINA',
    description: 'Mac 播放器',
    url: 'https://iina.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00BCD4', borderRadius: '4px', color: 'white' }}>I</div>
  },
  {
    id: 854,
    category: '软件工具',
    title: 'Movist Pro',
    description: 'Mac 播放器',
    url: 'https://movist.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#8BC34A', borderRadius: '4px', color: 'white' }}>MP</div>
  },
  {
    id: 855,
    category: '软件工具',
    title: 'Yoink',
    description: '文件中转站',
    url: 'https://eternalstorms.at/yoink',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5722', borderRadius: '4px', color: 'white' }}>Y</div>
  },
  {
    id: 856,
    category: '软件工具',
    title: 'Xnip',
    description: '轻量截图工具',
    url: 'https://xnipapp.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3F51B5', borderRadius: '4px', color: 'white' }}>X</div>
  },
  {
    id: 857,
    category: '软件工具',
    title: 'Shottr',
    description: '截图利器',
    url: 'https://shottr.cc',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#607D8B', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 858,
    category: '软件工具',
    title: 'PixelSnap 2',
    description: '截图利器',
    url: 'https://pixelsnap.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#795548', borderRadius: '4px', color: 'white' }}>PS</div>
  },
  {
    id: 859,
    category: '软件工具',
    title: 'CleanShot',
    description: '截图利器',
    url: 'https://cleanshot.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#455A64', borderRadius: '4px', color: 'white' }}>CS</div>
  },
  {
    id: 860,
    category: '软件工具',
    title: 'Free Ruler',
    description: '屏幕测量尺子',
    url: 'https://freerulerapp.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>FR</div>
  },
  {
    id: 861,
    category: '软件工具',
    title: 'MacZip',
    description: '解压缩工具',
    url: 'https://maczip.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9E9E9E', borderRadius: '4px', color: 'white' }}>MZ</div>
  },
  {
    id: 862,
    category: '软件工具',
    title: 'AirServer',
    description: '手机投屏软件',
    url: 'https://airserver.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>AS</div>
  },
  {
    id: 863,
    category: '软件工具',
    title: 'Remmo',
    description: '手机远程控制',
    url: 'https://remmo.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#673AB7', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 864,
    category: '软件工具',
    title: 'Parsec',
    description: '端对端远程工具',
    url: 'https://parsec.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 865,
    category: '软件工具',
    title: 'Keystroke Pro',
    description: '键盘提示工具',
    url: 'https://keystrokepro.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>KP</div>
  },
  {
    id: 866,
    category: '软件工具',
    title: 'ShowKeyPro',
    description: '键盘提示工具',
    url: 'https://showkeypro.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>SKP</div>
  },
  {
    id: 867,
    category: '软件工具',
    title: 'Rize',
    description: '智能时间跟踪工具',
    url: 'https://rize.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 868,
    category: '软件工具',
    title: 'Audacity',
    description: '音频编号',
    url: 'https://audacityteam.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 869,
    category: '软件工具',
    title: 'Calibre',
    description: '电子书籍管理软件',
    url: 'https://calibre-ebook.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00BCD4', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 870,
    category: '软件工具',
    title: 'Motrix',
    description: '下载工具',
    url: 'https://motrix.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#8BC34A', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 871,
    category: '软件工具',
    title: 'Snipaste',
    description: '截图工具',
    url: 'https://snipaste.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5722', borderRadius: '4px', color: 'white' }}>S</div>
  },

  // 在线学习分类
  {
    id: 872,
    category: '在线学习',
    title: '腾讯课堂',
    description: '在线教育平台',
    url: 'https://ke.qq.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#12B7F5', borderRadius: '4px', color: 'white' }}>腾讯</div>
  },
  {
    id: 873,
    category: '在线学习',
    title: '极客时间',
    description: '计算机、程序学习天地',
    url: 'https://time.geekbang.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B00', borderRadius: '4px', color: 'white' }}>极客</div>
  },
  {
    id: 874,
    category: '在线学习',
    title: '战课网',
    description: '设计、办公软件学习',
    url: 'https://www.zhanke.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFD700', borderRadius: '4px', color: 'white' }}>战课</div>
  },
  {
    id: 875,
    category: '在线学习',
    title: '巧匠课堂',
    description: '免费设计学习平台',
    url: 'https://www.qiaojiangclass.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF69B4', borderRadius: '4px', color: 'white' }}>巧匠</div>
  },
  {
    id: 876,
    category: '在线学习',
    title: '三节课',
    description: '企业学习平台',
    url: 'https://www.sanjieke.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1E90FF', borderRadius: '4px', color: 'white' }}>3节</div>
  },

  // 社区资讯分类
  {
    id: 877,
    category: '社区资讯',
    title: 'Dribbble',
    description: '全球最大设计社区',
    url: 'https://dribbble.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#EA4C89', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 878,
    category: '社区资讯',
    title: '站酷',
    description: '国内最大设计社区',
    url: 'https://www.zcool.com.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9B000', borderRadius: '4px', color: 'white' }}>站酷</div>
  },
  {
    id: 879,
    category: '社区资讯',
    title: 'Behance',
    description: 'Adobe旗下设计社区',
    url: 'https://www.behance.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1769FF', borderRadius: '4px', color: 'white' }}>B</div>
  },
  {
    id: 880,
    category: '社区资讯',
    title: 'UI中国',
    description: '用户体验设计平台',
    url: 'https://www.ui.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#007AFF', borderRadius: '4px', color: 'white' }}>UI</div>
  },
  {
    id: 881,
    category: '社区资讯',
    title: '优设',
    description: '设计学习平台',
    url: 'https://www.uisdc.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>优设</div>
  },
  {
    id: 882,
    category: '社区资讯',
    title: 'Azure 中文网',
    description: '学习 Azure',
    url: 'https://www.azure.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0078D4', borderRadius: '4px', color: 'white' }}>Azure</div>
  },
  {
    id: 883,
    category: '社区资讯',
    title: 'OurSketch',
    description: 'Sketch 学习',
    url: 'https://oursketch.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9500', borderRadius: '4px', color: 'white' }}>OS</div>
  },
  {
    id: 884,
    category: '社区资讯',
    title: 'AzureUX',
    description: 'Azure 新服务',
    url: 'https://azureux.microsoft.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0078D4', borderRadius: '4px', color: 'white' }}>UX</div>
  },
  {
    id: 885,
    category: '社区资讯',
    title: 'Figmacon',
    description: 'Figma 中文网',
    url: 'https://figmacon.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F24E1E', borderRadius: '4px', color: 'white' }}>Figma</div>
  },
  {
    id: 886,
    category: '社区资讯',
    title: 'Tob Design',
    description: 'B 端可视化社区',
    url: 'https://www.tobdesign.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4A90E2', borderRadius: '4px', color: 'white' }}>Tob</div>
  },
  {
    id: 887,
    category: '社区资讯',
    title: '知乎',
    description: '设计问答的天堂',
    url: 'https://www.zhihu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0084FF', borderRadius: '4px', color: 'white' }}>知乎</div>
  },
  {
    id: 888,
    category: '社区资讯',
    title: 'PMCAFF',
    description: '产品经理人社社区',
    url: 'https://www.pmcaff.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>PMC</div>
  },
  {
    id: 889,
    category: '社区资讯',
    title: 'Product Hunt',
    description: '发现新产品',
    url: 'https://www.producthunt.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#DA552F', borderRadius: '4px', color: 'white' }}>PH</div>
  },
  {
    id: 890,
    category: '社区资讯',
    title: 'G2',
    description: '发现新软件、服务',
    url: 'https://www.g2.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2383E2', borderRadius: '4px', color: 'white' }}>G2</div>
  },
  {
    id: 891,
    category: '社区资讯',
    title: '简书',
    description: '创作者的创作',
    url: 'https://www.jianshu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF8000', borderRadius: '4px', color: 'white' }}>简书</div>
  },
  {
    id: 892,
    category: '社区资讯',
    title: '36Kr',
    description: '让一部分人先看到未来',
    url: 'https://www.36kr.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B00', borderRadius: '4px', color: 'white' }}>36Kr</div>
  },
  {
    id: 893,
    category: '社区资讯',
    title: '宽范儿',
    description: '让技术触手可及',
    url: 'https://www.kuanfanr.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>宽范</div>
  },
  {
    id: 894,
    category: '社区资讯',
    title: '少数派',
    description: '高效工作，品质生活',
    url: 'https://sspai.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F75A53', borderRadius: '4px', color: 'white' }}>少数派</div>
  },
  {
    id: 895,
    category: '社区资讯',
    title: '掘金',
    description: '代码不止，掘金不停',
    url: 'https://juejin.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1E80FF', borderRadius: '4px', color: 'white' }}>掘金</div>
  },
  {
    id: 896,
    category: '社区资讯',
    title: '人人都是产品经理',
    description: '产品经理学习',
    url: 'https://www.woshipm.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>产品</div>
  },
  {
    id: 897,
    category: '社区资讯',
    title: '果壳',
    description: '科技有意思',
    url: 'https://www.guokr.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>果壳</div>
  },
  {
    id: 898,
    category: '社区资讯',
    title: 'Medium',
    description: '国外创作大平台',
    url: 'https://medium.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 899,
    category: '社区资讯',
    title: 'UX Gears',
    description: '发现新的工具',
    url: 'https://uxgears.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>UX</div>
  },
  {
    id: 900,
    category: '社区资讯',
    title: 'Marc Andrew',
    description: '优秀设计文章',
    url: 'https://marcandrew.ca',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#34495E', borderRadius: '4px', color: 'white' }}>MA</div>
  },
  {
    id: 901,
    category: '社区资讯',
    title: 'Use Panda',
    description: '聚合各大设计社区资讯',
    url: 'https://usepanda.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>Panda</div>
  },
  {
    id: 902,
    category: '社区资讯',
    title: 'Smashing Magazine',
    description: '设计、开发好时代',
    url: 'https://www.smashingmagazine.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E60012', borderRadius: '4px', color: 'white' }}>SM</div>
  },
  {
    id: 903,
    category: '社区资讯',
    title: '今日热榜',
    description: '聚合各个个热榜',
    url: 'https://tophub.today',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>热榜</div>
  },
  {
    id: 904,
    category: '社区资讯',
    title: 'Sidebar',
    description: '每日推荐一篇文章',
    url: 'https://sidebar.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>Sidebar</div>
  },
  {
    id: 905,
    category: '社区资讯',
    title: 'PintfiveToday',
    description: '每日 5 篇文章',
    url: 'https://pintfive.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E67E22', borderRadius: '4px', color: 'white' }}>P5</div>
  },
  {
    id: 906,
    category: '社区资讯',
    title: 'Mgreade',
    description: '全球网站、周刊、月报刊',
    url: 'https://www.mgreade.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 907,
    category: '社区资讯',
    title: 'Designup',
    description: '帮助地域成功设计需求',
    url: 'https://www.designup.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 908,
    category: '社区资讯',
    title: '68Design',
    description: '设计师接私活平台',
    url: 'https://www.68design.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>68</div>
  },
  {
    id: 909,
    category: '社区资讯',
    title: '云队友',
    description: '远程工作平台',
    url: 'https://www.yunduiyou.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>云队</div>
  },
  {
    id: 910,
    category: '社区资讯',
    title: 'Design Daily Report',
    description: '设计情报每日简报',
    url: 'https://www.ddddaily.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>DDR</div>
  },
  {
    id: 911,
    category: '社区资讯',
    title: 'Figma 数字花园',
    description: 'Figma 学习交流',
    url: 'https://www.figmarden.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F24E1E', borderRadius: '4px', color: 'white' }}>Figma</div>
  },
  {
    id: 912,
    category: '社区资讯',
    title: 'AnyWayPM',
    description: 'UI 设计和服务',
    url: 'https://anywaypm.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>AW</div>
  },
  {
    id: 913,
    category: '社区资讯',
    title: '小专栏',
    description: '专业人士知识社区',
    url: 'https://xiaozhuanlan.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>专栏</div>
  },
  {
    id: 914,
    category: '社区资讯',
    title: '面包多',
    description: '付费知识制作社区',
    url: 'https://mianbaoduo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F1C40F', borderRadius: '4px', color: 'white' }}>面包</div>
  },
  {
    id: 915,
    category: '社区资讯',
    title: 'Substack',
    description: '国外见外性社区',
    url: 'https://substack.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 916,
    category: '社区资讯',
    title: 'MaxiBestOf',
    description: '精选学术和实用网站',
    url: 'https://maxibestof.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E67E22', borderRadius: '4px', color: 'white' }}>MB</div>
  },
  {
    id: 917,
    category: '社区资讯',
    title: '由我',
    description: '站搭建部署平台',
    url: 'https://www.youwoxing.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>由我</div>
  },
  {
    id: 918,
    category: '社区资讯',
    title: 'GitWork',
    description: 'IT 项目经理工作台',
    url: 'https://www.gitwork.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F34F29', borderRadius: '4px', color: 'white' }}>Git</div>
  },

  // 数据可视化分类
  {
    id: 919,
    category: '数据可视化',
    title: 'Echarts',
    description: '开源可视化图表库',
    url: 'https://echarts.apache.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3398DB', borderRadius: '4px', color: 'white' }}>E</div>
  },
  {
    id: 920,
    category: '数据可视化',
    title: 'AntV',
    description: '蚂蚁数据可视化',
    url: 'https://antv.antgroup.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1890FF', borderRadius: '4px', color: 'white' }}>AntV</div>
  },
  {
    id: 921,
    category: '数据可视化',
    title: 'Recharts',
    description: '开源 React 图表',
    url: 'https://recharts.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#8884d8', borderRadius: '4px', color: 'white' }}>Re</div>
  },
  {
    id: 922,
    category: '数据可视化',
    title: 'amCharts',
    description: '图表与地图',
    url: 'https://www.amcharts.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>am</div>
  },
  {
    id: 923,
    category: '数据可视化',
    title: 'FusionCharts',
    description: '即用图表库',
    url: 'https://www.fusioncharts.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4ECDC4', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 924,
    category: '数据可视化',
    title: 'Highcharts',
    description: '无调整基础地图',
    url: 'https://www.highcharts.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#7CB5EC', borderRadius: '4px', color: 'white' }}>H</div>
  },
  {
    id: 925,
    category: '数据可视化',
    title: '图之典',
    description: '最全可视化图表介绍',
    url: 'https://www.tuzhidian.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9B000', borderRadius: '4px', color: 'white' }}>图典</div>
  },
  {
    id: 926,
    category: '数据可视化',
    title: 'D3.js',
    description: '数据可视化专家',
    url: 'https://d3js.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>D3</div>
  },
  {
    id: 927,
    category: '数据可视化',
    title: 'Tableau Public',
    description: '开源可视化平台',
    url: 'https://public.tableau.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2C6BA0', borderRadius: '4px', color: 'white' }}>TP</div>
  },
  {
    id: 928,
    category: '数据可视化',
    title: 'Matplotlib',
    description: '全方位认知可视化',
    url: 'https://matplotlib.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#11557C', borderRadius: '4px', color: 'white' }}>MPL</div>
  },
  {
    id: 929,
    category: '数据可视化',
    title: 'Seaborn',
    description: '基于 Matplotlib 可视化',
    url: 'https://seaborn.pydata.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4C72B0', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 930,
    category: '数据可视化',
    title: '海致 BDP',
    description: '数据可视化分析',
    url: 'https://www.haizhi.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>BDP</div>
  },
  {
    id: 931,
    category: '数据可视化',
    title: 'RAWGraphs',
    description: '本质数据图表',
    url: 'https://rawgraphs.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>RAW</div>
  },
  {
    id: 932,
    category: '数据可视化',
    title: 'Generator Test Networks',
    description: '各种网络拓扑图',
    url: 'https://www.generator.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>GTN</div>
  },
  {
    id: 933,
    category: '数据可视化',
    title: 'DataV',
    description: '可视化应用搭建工具',
    url: 'https://datav.aliyun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>DataV</div>
  },
  {
    id: 934,
    category: '数据可视化',
    title: '百度开放平台',
    description: '丰富的地图产品服务',
    url: 'https://open.baidu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3178C6', borderRadius: '4px', color: 'white' }}>百度</div>
  },
  {
    id: 935,
    category: '数据可视化',
    title: 'Cesium',
    description: '3D 数据可视化',
    url: 'https://cesium.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 936,
    category: '数据可视化',
    title: 'Digital Attack Map',
    description: '网络攻击可视化',
    url: 'https://digitalattackmap.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>DAM</div>
  },
  {
    id: 937,
    category: '数据可视化',
    title: 'Graphy',
    description: '生成交互式高度图表',
    url: 'https://graphy.app',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 938,
    category: '数据可视化',
    title: '易知微',
    description: '大数据可视化平台',
    url: 'https://www.easyv.cloud',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1890FF', borderRadius: '4px', color: 'white' }}>易知</div>
  },
  {
    id: 939,
    category: '数据可视化',
    title: 'Omlet',
    description: 'Zaplin 设计系统数据工具',
    url: 'https://omlet.dev',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F39C12', borderRadius: '4px', color: 'white' }}>O</div>
  },
  {
    id: 940,
    category: '数据可视化',
    title: 'ChartCube',
    description: '自定义数据可视化图表',
    url: 'https://chartcube.alibaba.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>CC</div>
  },
  {
    id: 941,
    category: '数据可视化',
    title: 'ZingChart',
    description: 'JavaScript 图表库',
    url: 'https://www.zingchart.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>ZC</div>
  },
  {
    id: 942,
    category: '数据可视化',
    title: 'AnyChart',
    description: 'JavaScript 图表库',
    url: 'https://www.anychart.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>AC</div>
  },
  {
    id: 943,
    category: '数据可视化',
    title: 'Google Charts',
    description: '谷歌图表库',
    url: 'https://developers.google.com/chart',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4285F4', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 944,
    category: '数据可视化',
    title: 'Hiplot',
    description: '高维数据可视化分析',
    url: 'https://hiplot.com.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>H</div>
  },
  {
    id: 945,
    category: '数据可视化',
    title: 'DataEase',
    description: '开源可视化分析工具',
    url: 'https://dataease.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>DE</div>
  },
  {
    id: 946,
    category: '数据可视化',
    title: 'makeapie charts',
    description: 'echarts 图表社区',
    url: 'https://www.makeapie.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3398DB', borderRadius: '4px', color: 'white' }}>MP</div>
  },
  {
    id: 947,
    category: '数据可视化',
    title: '图界',
    description: 'GIS、地图学、3D',
    url: 'https://www.tujie.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9B000', borderRadius: '4px', color: 'white' }}>图界</div>
  },

  // 云计算分类
  {
    id: 948,
    category: '云计算',
    title: 'Google Cloud',
    description: '谷歌云',
    url: 'https://cloud.google.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4285F4', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 949,
    category: '云计算',
    title: 'Azure',
    description: '微软 Azure',
    url: 'https://azure.microsoft.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0078D4', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 950,
    category: '云计算',
    title: 'AWS',
    description: '亚马逊云',
    url: 'https://aws.amazon.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9900', borderRadius: '4px', color: 'white' }}>AWS</div>
  },
  {
    id: 951,
    category: '云计算',
    title: 'Nutani',
    description: '运行任意规模的应用',
    url: 'https://www.nutanix.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00B4D8', borderRadius: '4px', color: 'white' }}>N</div>
  },
  {
    id: 952,
    category: '云计算',
    title: '青云 QingCloud',
    description: '第一家云服务上市公司',
    url: 'https://www.qingcloud.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#22C55E', borderRadius: '4px', color: 'white' }}>青云</div>
  },
  {
    id: 953,
    category: '云计算',
    title: '阿里云',
    description: '上云就上阿里云',
    url: 'https://www.aliyun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>阿里云</div>
  },
  {
    id: 954,
    category: '云计算',
    title: '腾讯云',
    description: '产业变革，互联未来',
    url: 'https://cloud.tencent.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1DA1F2', borderRadius: '4px', color: 'white' }}>腾讯云</div>
  },
  {
    id: 955,
    category: '云计算',
    title: '百度云',
    description: '智能时代基础设施',
    url: 'https://cloud.baidu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3178C6', borderRadius: '4px', color: 'white' }}>百度云</div>
  },
  {
    id: 956,
    category: '云计算',
    title: '华为云',
    description: '智能，见未来',
    url: 'https://www.huaweicloud.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E60012', borderRadius: '4px', color: 'white' }}>华为云</div>
  },
  {
    id: 957,
    category: '云计算',
    title: '京东云',
    description: '预见无限可能',
    url: 'https://www.jdcloud.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E2231A', borderRadius: '4px', color: 'white' }}>京东云</div>
  },
  {
    id: 958,
    category: '云计算',
    title: '金山云',
    description: '全球品质云服务专家',
    url: 'https://www.ksyun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E60012', borderRadius: '4px', color: 'white' }}>金山云</div>
  },
  {
    id: 959,
    category: '云计算',
    title: '网易云',
    description: '专为企业数字化而来',
    url: 'https://www.163yun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#D92B2B', borderRadius: '4px', color: 'white' }}>网易云</div>
  },
  {
    id: 960,
    category: '云计算',
    title: '新浪云',
    description: '免运云托管计算服务',
    url: 'https://www.sinacloud.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E6162D', borderRadius: '4px', color: 'white' }}>新浪云</div>
  },
  {
    id: 961,
    category: '云计算',
    title: '浪潮云',
    description: '无处不在的计算',
    url: 'https://www.inspur.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#007AFF', borderRadius: '4px', color: 'white' }}>浪潮云</div>
  },
  {
    id: 962,
    category: '云计算',
    title: '花生云',
    description: '整合 CDN 专业服务商',
    url: 'https://www.zhihuishu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>花生云</div>
  },
  {
    id: 963,
    category: '云计算',
    title: 'UCloud',
    description: '公有云便利上市',
    url: 'https://www.ucloud.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#722ED1', borderRadius: '4px', color: 'white' }}>UCloud</div>
  },
  {
    id: 964,
    category: '云计算',
    title: '又拍云',
    description: '加速全球服务 CDN',
    url: 'https://www.upyun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>又拍云</div>
  },
  {
    id: 965,
    category: '云计算',
    title: '七牛云',
    description: '加速在服务 CDN',
    url: 'https://www.qiniu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#007AFF', borderRadius: '4px', color: 'white' }}>七牛云</div>
  },
  {
    id: 966,
    category: '云计算',
    title: '帝联云',
    description: '一站式混合云平台',
    url: 'https://www.dnion.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>帝联云</div>
  },
  {
    id: 967,
    category: '云计算',
    title: '小鸟云',
    description: '专注云托管技术',
    url: 'https://www.niaoyun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>小鸟云</div>
  },
  {
    id: 968,
    category: '云计算',
    title: '小草云',
    description: '网站托管，域名注册',
    url: 'https://www.xiaocaoyun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>小草云</div>
  },
  {
    id: 969,
    category: '云计算',
    title: '天翼云',
    description: '中国电信天翼云门户',
    url: 'https://www.ctyun.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>天翼云</div>
  },
  {
    id: 970,
    category: '云计算',
    title: '盛大云',
    description: '整合大型游戏的公有云',
    url: 'https://www.grandcloud.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>盛大云</div>
  },
  {
    id: 971,
    category: '云计算',
    title: '青云',
    description: '专注于私有云航空安全',
    url: 'https://www.qingcloud.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#22C55E', borderRadius: '4px', color: 'white' }}>青云</div>
  },
  {
    id: 972,
    category: '云计算',
    title: 'SmartX',
    description: '超融合架构',
    url: 'https://www.smartx.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>SmartX</div>
  },
  {
    id: 973,
    category: '云计算',
    title: 'ZStack',
    description: '开源 IaaS 平台',
    url: 'https://www.zstack.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>ZStack</div>
  },
  {
    id: 974,
    category: '云计算',
    title: 'CoresHub',
    description: '云工程石计算',
    url: 'https://www.coreshub.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>CoresHub</div>
  },

  // 翻译工具分类
  {
    id: 975,
    category: '翻译工具',
    title: 'Google 翻译',
    description: '谷歌翻译服务',
    url: 'https://translate.google.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4285F4', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 976,
    category: '翻译工具',
    title: '百度翻译',
    description: '百度翻译服务',
    url: 'https://fanyi.baidu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3178C6', borderRadius: '4px', color: 'white' }}>百度</div>
  },
  {
    id: 977,
    category: '翻译工具',
    title: '有道翻译',
    description: '有道翻译服务',
    url: 'https://fanyi.youdao.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>有道</div>
  },
  {
    id: 978,
    category: '翻译工具',
    title: 'DeepL',
    description: 'AI 翻译服务',
    url: 'https://www.deepl.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0096FF', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 979,
    category: '翻译工具',
    title: '彩云小译',
    description: '智能翻译工具',
    url: 'https://fanyi.caiyunapp.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>彩云</div>
  },
  {
    id: 980,
    category: '翻译工具',
    title: '阿里翻译',
    description: '阿里巴巴翻译服务',
    url: 'https://translate.alibaba.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>阿里</div>
  },
  {
    id: 981,
    category: '翻译工具',
    title: '腾讯翻译君',
    description: '腾讯翻译服务',
    url: 'https://fanyi.qq.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1DA1F2', borderRadius: '4px', color: 'white' }}>腾讯</div>
  },
  {
    id: 982,
    category: '翻译工具',
    title: 'Bing 翻译',
    description: '微软翻译服务',
    url: 'https://www.bing.com/translator',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0078D4', borderRadius: '4px', color: 'white' }}>Bing</div>
  },
  {
    id: 983,
    category: '翻译工具',
    title: '沪江小D',
    description: '日语翻译工具',
    url: 'https://dict.hjenglish.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>沪江</div>
  },
  {
    id: 984,
    category: '翻译工具',
    title: 'Linguee',
    description: '多语言翻译词典',
    url: 'https://www.linguee.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 985,
    category: '翻译工具',
    title: 'Reverso',
    description: '在线翻译和词典',
    url: 'https://www.reverso.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 986,
    category: '翻译工具',
    title: 'Collins Dictionary',
    description: '柯林斯词典',
    url: 'https://www.collinsdictionary.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 987,
    category: '翻译工具',
    title: 'Oxford Dictionary',
    description: '牛津词典',
    url: 'https://www.oxfordlearnersdictionaries.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#34495E', borderRadius: '4px', color: 'white' }}>O</div>
  },
  {
    id: 988,
    category: '翻译工具',
    title: 'Merriam-Webster',
    description: '韦氏词典',
    url: 'https://www.merriam-webster.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E67E22', borderRadius: '4px', color: 'white' }}>MW</div>
  },
  {
    id: 989,
    category: '翻译工具',
    title: 'Cambridge Dictionary',
    description: '剑桥词典',
    url: 'https://dictionary.cambridge.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 990,
    category: '翻译工具',
    title: 'FreeDict',
    description: '免费在线词典',
    url: 'https://www.freedict.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: '4px', color: 'white' }}>FD</div>
  },
  {
    id: 991,
    category: '翻译工具',
    title: 'WordReference',
    description: '多语言词典',
    url: 'https://www.wordreference.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>WR</div>
  },
  {
    id: 992,
    category: '翻译工具',
    title: 'Translate.com',
    description: '在线翻译服务',
    url: 'https://www.translate.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 993,
    category: '翻译工具',
    title: 'Yandex.Translate',
    description: '俄罗斯翻译服务',
    url: 'https://translate.yandex.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF0000', borderRadius: '4px', color: 'white' }}>Y</div>
  },
  {
    id: 994,
    category: '翻译工具',
    title: 'iTranslate',
    description: '多语言翻译应用',
    url: 'https://www.itranslate.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>iT</div>
  },

  // 网盘工具分类
  {
    id: 995,
    category: '网盘工具',
    title: '坚果云网盘',
    description: '文件共享共享',
    url: 'https://www.jianguoyun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#8E71C1', borderRadius: '4px', color: 'white' }}>坚</div>
  },
  {
    id: 996,
    category: '网盘工具',
    title: '百度网盘',
    description: '多端共用',
    url: 'https://pan.baidu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3178C6', borderRadius: '4px', color: 'white' }}>百</div>
  },
  {
    id: 997,
    category: '网盘工具',
    title: '阿里云盘',
    description: '你的数字世界',
    url: 'https://www.aliyundrive.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>阿里</div>
  },
  {
    id: 998,
    category: '网盘工具',
    title: 'Google Drive',
    description: '云端网盘',
    url: 'https://drive.google.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4285F4', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 999,
    category: '网盘工具',
    title: '蓝奏云',
    description: '天下武功，唯快不破',
    url: 'https://www.lanzou.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF7A00', borderRadius: '4px', color: 'white' }}>蓝</div>
  },
  {
    id: 1000,
    category: '网盘工具',
    title: '夸克网盘',
    description: '阿里旗下网盘',
    url: 'https://pan.quark.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>夸</div>
  },
  {
    id: 1001,
    category: '网盘工具',
    title: 'Dropbox',
    description: '站在国外网盘',
    url: 'https://www.dropbox.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0061FF', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 1002,
    category: '网盘工具',
    title: 'OneDrive',
    description: '微软网盘',
    url: 'https://onedrive.live.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0078D4', borderRadius: '4px', color: 'white' }}>OD</div>
  },
  {
    id: 1003,
    category: '网盘工具',
    title: 'DROP',
    description: '设计资源网盘',
    url: 'https://drop.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5722', borderRadius: '4px', color: 'white' }}>D</div>
  },

  // 邮箱服务分类
  {
    id: 1004,
    category: '邮箱服务',
    title: 'Gmail',
    description: '谷歌邮箱',
    url: 'https://mail.google.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#EA4335', borderRadius: '4px', color: 'white' }}>G</div>
  },
  {
    id: 1005,
    category: '邮箱服务',
    title: 'Outlook',
    description: '微软邮箱',
    url: 'https://outlook.live.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0078D4', borderRadius: '4px', color: 'white' }}>O</div>
  },
  {
    id: 1006,
    category: '邮箱服务',
    title: '163邮箱',
    description: '网易邮箱',
    url: 'https://mail.163.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1890FF', borderRadius: '4px', color: 'white' }}>163</div>
  },
  {
    id: 1007,
    category: '邮箱服务',
    title: 'QQ邮箱',
    description: '腾讯邮箱',
    url: 'https://mail.qq.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#12B7F5', borderRadius: '4px', color: 'white' }}>QQ</div>
  },
  {
    id: 1008,
    category: '邮箱服务',
    title: '新浪邮箱',
    description: '新浪邮箱',
    url: 'https://mail.sina.com.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E6162D', borderRadius: '4px', color: 'white' }}>新浪</div>
  },
  {
    id: 1009,
    category: '邮箱服务',
    title: '阿里云邮箱',
    description: '阿里云邮箱',
    url: 'https://mail.aliyun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>阿里</div>
  },
  {
    id: 1010,
    category: '邮箱服务',
    title: 'Foxmail',
    description: '腾讯邮箱客户端',
    url: 'https://www.foxmail.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#12B7F5', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 1011,
    category: '邮箱服务',
    title: 'Yahoo Mail',
    description: '雅虎邮箱',
    url: 'https://mail.yahoo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#410093', borderRadius: '4px', color: 'white' }}>Y</div>
  },
  {
    id: 1012,
    category: '邮箱服务',
    title: 'ProtonMail',
    description: '加密邮箱',
    url: 'https://protonmail.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#6D4AFF', borderRadius: '4px', color: 'white' }}>P</div>
  },

  // 影视娱乐分类
  {
    id: 1013,
    category: '影视娱乐',
    title: '人人影视分享站',
    description: '人人影视分享站',
    url: 'https://www.rrys2020.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1890FF', borderRadius: '4px', color: 'white' }}>人</div>
  },
  {
    id: 1014,
    category: '影视娱乐',
    title: '放放吧',
    description: '全网高清免费下载',
    url: 'https://www.fangfangba.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#52C41A', borderRadius: '4px', color: 'white' }}>放</div>
  },
  {
    id: 1015,
    category: '影视娱乐',
    title: '手机铃声之本',
    description: '全网铃声免费下载',
    url: 'https://www.ringdiy.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#722ED1', borderRadius: '4px', color: 'white' }}>铃</div>
  },
  {
    id: 1016,
    category: '影视娱乐',
    title: 'MusicEnc',
    description: '免费音乐下载',
    url: 'https://www.musicenc.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FAAD14', borderRadius: '4px', color: 'white' }}>M</div>
  },
  {
    id: 1017,
    category: '影视娱乐',
    title: 'OpenYYY',
    description: '免费歌曲软件下载mp3',
    url: 'https://www.openyyy.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#13C2C2', borderRadius: '4px', color: 'white' }}>O</div>
  },
  {
    id: 1018,
    category: '影视娱乐',
    title: '酷狗',
    description: '音乐、直播娱乐平台',
    url: 'https://www.kugou.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00C1DE', borderRadius: '4px', color: 'white' }}>酷</div>
  },
  {
    id: 1019,
    category: '影视娱乐',
    title: '千千音乐',
    description: '听见世界',
    url: 'https://music.taihe.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E6162D', borderRadius: '4px', color: 'white' }}>千</div>
  },
  {
    id: 1020,
    category: '影视娱乐',
    title: 'KMPlayer',
    description: 'We Play All',
    url: 'https://www.kmplayer.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#722ED1', borderRadius: '4px', color: 'white' }}>K</div>
  },
  {
    id: 1021,
    category: '影视娱乐',
    title: 'foobar2000',
    description: '全能无损音乐播放器',
    url: 'https://www.foobar2000.org',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4A4A4A', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 1022,
    category: '影视娱乐',
    title: 'Spotify',
    description: '倾听这一切',
    url: 'https://www.spotify.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1DB954', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 1023,
    category: '影视娱乐',
    title: 'Bilibili',
    description: '哔哩哔哩 (゜-゜)つロ 干杯~',
    url: 'https://www.bilibili.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FB7299', borderRadius: '4px', color: 'white' }}>B</div>
  },
  {
    id: 1024,
    category: '影视娱乐',
    title: 'AcFun',
    description: '认真你就输啦 (゜-゜)つロ 干杯~',
    url: 'https://www.acfun.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F77D0A', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 1025,
    category: '影视娱乐',
    title: '豆瓣电影',
    description: '国内最大的电影社区',
    url: 'https://movie.douban.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00B51D', borderRadius: '4px', color: 'white' }}>豆</div>
  },
  {
    id: 1026,
    category: '影视娱乐',
    title: '指弹音乐',
    description: '开源音乐工具',
    url: 'https://www.fingerstylechina.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#52C41A', borderRadius: '4px', color: 'white' }}>指</div>
  },
  {
    id: 1027,
    category: '影视娱乐',
    title: 'Swinsian',
    description: 'Mac 专用音乐软件',
    url: 'https://swinsian.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FAAD14', borderRadius: '4px', color: 'white' }}>S</div>
  },

  // 数据恢复分类
  {
    id: 1028,
    category: '数据恢复',
    title: 'Disk Drill',
    description: '多平台数据恢复工具',
    url: 'https://www.cleverfiles.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>D</div>
  },
  {
    id: 1029,
    category: '数据恢复',
    title: 'PhotoRec',
    description: '全平台开源免费',
    url: 'https://www.cgsecurity.org/wiki/PhotoRec',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>P</div>
  },
  {
    id: 1030,
    category: '数据恢复',
    title: 'EaseUS Data Recovery Wizard',
    description: '免费与付费版本',
    url: 'https://www.easeus.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B00', borderRadius: '4px', color: 'white' }}>E</div>
  },
  {
    id: 1031,
    category: '数据恢复',
    title: 'Stellar Data Recovery',
    description: '全平台付费',
    url: 'https://www.stellarinfo.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E91E63', borderRadius: '4px', color: 'white' }}>S</div>
  },
  {
    id: 1032,
    category: '数据恢复',
    title: 'DiskGenius',
    description: '老牌经典 Windows',
    url: 'https://www.diskgenius.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC107', borderRadius: '4px', color: 'white' }}>DG</div>
  },
  {
    id: 1033,
    category: '数据恢复',
    title: 'WinHex',
    description: '老牌 Windows 工具',
    url: 'https://www.x-ways.net/winhex',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>W</div>
  },
  {
    id: 1034,
    category: '数据恢复',
    title: 'R-Studio',
    description: '专业强大付费工具',
    url: 'https://www.r-studio.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F44336', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 1035,
    category: '数据恢复',
    title: 'Wondershare Recoverit',
    description: '万兴旗下付费工具',
    url: 'https://recoverit.wondershare.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4A90E2', borderRadius: '4px', color: 'white' }}>WR</div>
  },
  {
    id: 1036,
    category: '数据恢复',
    title: 'Recuva',
    description: '免费版 Windows',
    url: 'https://www.ccleaner.com/recuva',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#607D8B', borderRadius: '4px', color: 'white' }}>R</div>
  },

  // 其他资源分类
  {
    id: 1037,
    category: '其他资源',
    title: 'UI Guideline',
    description: '各种软件不同网站的规范',
    url: 'https://www.uiguide.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>UI</div>
  },
  {
    id: 1038,
    category: '其他资源',
    title: 'UI Playbook',
    description: '各种组件用法与实现',
    url: 'https://www.uipatterns.io',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B59B6', borderRadius: '4px', color: 'white' }}>UI</div>
  },
  {
    id: 1039,
    category: '其他资源',
    title: '觅果资源网',
    description: '流量基地',
    url: 'https://www.miguo666.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E74C3C', borderRadius: '4px', color: 'white' }}>觅</div>
  },
  {
    id: 1040,
    category: '其他资源',
    title: '掘金猫',
    description: '网站采集工具',
    url: 'https://www.juejinmao.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>掘</div>
  },
  {
    id: 1041,
    category: '其他资源',
    title: 'YouTube 视频下载',
    description: 'YouTube 视频下载',
    url: 'https://www.y2mate.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF0000', borderRadius: '4px', color: 'white' }}>Y</div>
  },
  {
    id: 1042,
    category: '其他资源',
    title: 'Twitter 视频下载',
    description: 'Twitter 视频下载',
    url: 'https://www.twittervideodownloader.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1DA1F2', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 1043,
    category: '其他资源',
    title: 'Apptorrent',
    description: 'Mac 软件下载',
    url: 'https://www.apptorrent.ru',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#52C41A', borderRadius: '4px', color: 'white' }}>A</div>
  },
  {
    id: 1044,
    category: '其他资源',
    title: '仙剑奇侠传英特网',
    description: '仙剑奇侠传专题网站',
    url: 'https://www.palunion.net',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E67E22', borderRadius: '4px', color: 'white' }}>仙</div>
  },
  {
    id: 1045,
    category: '其他资源',
    title: '螺江数据',
    description: '全国各省市 GDP 等',
    url: 'https://www.luojiangdata.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>螺</div>
  },
  {
    id: 1046,
    category: '其他资源',
    title: '贝贝 BiliBili',
    description: 'B 站视频下载',
    url: 'https://www.beibei.bilibili.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FB7299', borderRadius: '4px', color: 'white' }}>贝</div>
  },
  {
    id: 1047,
    category: '其他资源',
    title: '奇迹杀',
    description: '应用下载',
    url: 'https://www.qijisha.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>奇</div>
  },
  {
    id: 1048,
    category: '其他资源',
    title: 'Xclient',
    description: '应用下载',
    url: 'https://www.xclient.info',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2C3E50', borderRadius: '4px', color: 'white' }}>X</div>
  },

  // 我的常用分类
  {
    id: 1049,
    category: '我的常用',
    title: '百度识图',
    description: '百度识图 是你所以为',
    url: 'https://graph.baidu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3178C6', borderRadius: '4px', color: 'white' }}>百</div>
  },
  {
    id: 1050,
    category: '我的常用',
    title: 'TimeCat',
    description: '在浏览器中捕获类似视频帧',
    url: 'https://timecat.xyz',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 1051,
    category: '我的常用',
    title: 'Caps To Lowercase',
    description: '转工具大全',
    url: 'https://www.capsitolowercase.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4ECDC4', borderRadius: '4px', color: 'white' }}>C</div>
  },
  {
    id: 1052,
    category: '我的常用',
    title: 'TinyPNG',
    description: '图片压缩神器',
    url: 'https://tinypng.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2196F3', borderRadius: '4px', color: 'white' }}>T</div>
  },
  {
    id: 1053,
    category: '我的常用',
    title: 'imageTool',
    description: '免费图像格式文件处理',
    url: 'https://www.imagestool.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF9800', borderRadius: '4px', color: 'white' }}>I</div>
  },
  {
    id: 1054,
    category: '我的常用',
    title: '语雀',
    description: '新一代云知识库',
    url: 'https://www.yuque.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00B51D', borderRadius: '4px', color: 'white' }}>语</div>
  },
  {
    id: 1055,
    category: '我的常用',
    title: 'Iconfont',
    description: '阿里巴巴矢量图标库',
    url: 'https://www.iconfont.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>I</div>
  },
  {
    id: 1056,
    category: '我的常用',
    title: 'Remix Icon',
    description: '开源图标图标库',
    url: 'https://remixicon.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3498DB', borderRadius: '4px', color: 'white' }}>R</div>
  },
  {
    id: 1057,
    category: '我的常用',
    title: 'Qingicon',
    description: '青云开源图标库',
    url: 'https://qingicon.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: '4px', color: 'white' }}>Q</div>
  },
  {
    id: 1058,
    category: '我的常用',
    title: 'Lucide',
    description: '免费线性图标图标',
    url: 'https://lucide.dev',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#111', borderRadius: '4px', color: 'white' }}>L</div>
  },
  {
    id: 1059,
    category: '我的常用',
    title: 'Figma',
    description: '搞设计，搞协作',
    url: 'https://www.figma.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F24E1E', borderRadius: '4px', color: 'white' }}>F</div>
  },
  {
    id: 1060,
    category: '我的常用',
    title: '万潮',
    description: '用灵感汇聚出设计',
    url: 'https://www.wanchaodesign.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#9C27B0', borderRadius: '4px', color: 'white' }}>万</div>
  },
  {
    id: 1061,
    category: '我的常用',
    title: '百度统计',
    description: '百度统计流量统计分析平台',
    url: 'https://tongji.baidu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3178C6', borderRadius: '4px', color: 'white' }}>统</div>
  },
  {
    id: 1062,
    category: '我的常用',
    title: '洗卷',
    description: '网站用户体验分析平台',
    url: 'https://www.xijuan.cn',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: '4px', color: 'white' }}>洗</div>
  },
  {
    id: 1063,
    category: '我的常用',
    title: '阿里云',
    description: '上云就上阿里云',
    url: 'https://www.aliyun.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6A00', borderRadius: '4px', color: 'white' }}>阿</div>
  },
  {
    id: 1064,
    category: '我的常用',
    title: '百度翻译',
    description: '多语种互译即时翻译',
    url: 'https://fanyi.baidu.com',
    icon: <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3178C6', borderRadius: '4px', color: 'white' }}>译</div>
  }
];







export default cards;
