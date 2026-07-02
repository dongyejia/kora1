/**
 * Kora Website Content Data
 */

export interface CapabilityCard {
  id: string;
  icon: string;
  title: string;
  desc: string;
  badge?: string;
  features: string[];
}

export interface ComparisonRow {
  feature: string;
  kora: { text: string; highlight: boolean };
  traditionalAI: string;
  mapApps: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'kora';
  time?: string;
  content: string;
  mapCards?: Array<{
    name: string;
    rating: number;
    price: number;
    location: string;
    description: string;
    link: string;
  }>;
}

export const CAPABILITIES: CapabilityCard[] = [
  {
    id: 'food',
    icon: '🍜',
    title: '吃喝玩乐',
    desc: '深度挖掘宝藏小店与特色夜生活',
    badge: '品质之选',
    features: ['本地深夜食堂', '腔调咖啡小馆', 'City Walk独家路线', '不随大流的特色酒吧'],
  },
  {
    id: 'search',
    icon: '🗺️',
    title: '实时找店',
    desc: '直连中国本地高德导航，拒绝瞎编',
    badge: '真实API',
    features: ['高德地图真实API', '100%真实有效地址', '直接唤醒手机导航', '营业状态实时校验'],
  },
  {
    id: 'survival',
    icon: '🚕',
    title: '生存指南',
    desc: '解决在中国出行、支付等各种痛点',
    badge: '刚需避坑',
    features: ['微信/支付宝支付绑定', '滴滴/地铁高效乘车', '特色点菜小技巧', '突发紧急情况应对'],
  },
  {
    id: 'translator',
    icon: '🗣️',
    title: '中文帮手',
    desc: '最懂中国接地气人情世故的翻译官',
    badge: '地道表达',
    features: ['过敏避坑中英对照卡', '最实用生活短语', '地道方言/网络梗梗直译', '菜单与路牌智能随拍'],
  },
];

export const COMPARISONS: ComparisonRow[] = [
  {
    feature: '中国本地地址准确度',
    kora: { text: '100% 准确 (直连高德地图API, 提供真实导航链接)', highlight: true },
    traditionalAI: '经常胡编乱造、凭空捏造中国地址',
    mapApps: '只有地址, 缺乏针对用户意图的深度解析',
  },
  {
    feature: '推荐逻辑',
    kora: { text: '按品质与独特口味推 (主编式挑选, 宁缺毋滥)', highlight: true },
    traditionalAI: '照搬过时的全网旅游大路货攻略',
    mapApps: '按商业广告或单纯的“大众人气”堆砌结果',
  },
  {
    feature: '避坑避雷能力',
    kora: { text: '过滤游客陷阱黑名单 (算法过滤不掉的坑我帮你避)', highlight: true },
    traditionalAI: '无法分辨网红滤镜与真实避雷贴',
    mapApps: '充斥大量刷单好评和商业软文推荐',
  },
  {
    feature: '推荐数量',
    kora: { text: '只推荐最适合的 2-3 家 (并附带最犀利的理由)', highlight: true },
    traditionalAI: '长篇大论列出十几家, 让人产生选择困难',
    mapApps: '千百家店列表堆叠, 难以沙里淘金',
  },
];

export const CHAT_STEPS: ChatMessage[] = [
  {
    id: 'q1',
    sender: 'user',
    content: '我在武汉，现在天气很热，请你帮我规划一天和女朋友的约会行程',
  },
  {
    id: 'a1',
    sender: 'kora',
    content: 'dong,来 —— 给你排一版武汉大热天专属约会线，核心原则：**白天躲空调，傍晚才出门，全程离冷气不超过 5 分钟**。这么热带女朋友暴走户外是大忌，咱反着来。\n\n先给你一版完整节奏，再补几个实测好评的落脚点：',
  },
  {
    id: 'a1-detail',
    sender: 'kora',
    content: '🚗 **武汉高温约会 · 一日线（避暑版）**\n\n☀️ **上午：偏晚出门（11:00 前别在户外）**\n睡到自然醒，别赶早。约会不是苦行。\n\n☕ **中午：精致咖啡馆歇脚 + 聊天（11:30-14:00）**\n大热天从一杯冰咖啡开始最舒服。挑一家有腔调、坐得住的：',
    mapCards: [
      {
        name: 'Lakeside 湖边咖啡',
        rating: 4.7,
        price: 51,
        location: '楚河汉街',
        description: '在楚河汉街、临湖，空间敞亮，坐一下午都不腻，女生喜欢的氛围。而且开到凌晨 2 点，你们节奏随意。周边就是汉街，吃喝逛全在一块，动线顺。',
        link: 'https://uri.amap.com/marker?position=114.333402,30.560269&name=Lakeside 湖边咖啡',
      }
    ]
  },
  {
    id: 'a1-detail-2',
    sender: 'kora',
    content: '🏛️ **下午：全程室内（14:00-17:30）—— 这段最关键**\n高温别硬撑，选一个大型室内空间泡整个下午。武汉的最优解：\n• **楚河汉街一带**：吃喝、电影、书店、小店一条龙，全程有空调檐廊，不暴晒\n• 或去 **武汉博物馆/湖北省博物馆**（免费、凉快、有内容，曾侯乙编钟很出片）—— 文化约会加分，还避暑\n\n🌅 **傍晚：太阳下山才出门看景（18:30后）**\n等日头软了，再安排户外浪漫这一下：\n• **东湖凌波门栈桥** 一带，傍晚湖风一吹，是武汉本地情侣最爱的黄昏地。',
    mapCards: [
      {
        name: '凌波门·湖山咖啡 HOLLL',
        rating: 4.6,
        price: 48,
        location: '东湖凌波门',
        description: '就在东湖凌波门栈桥边，看湖看落日的绝佳位。傍晚来一杯，拍照浪漫值拉满。散步 + 咖啡一次搞定，不用暴晒。',
        link: 'https://uri.amap.com/marker?position=114.373721,30.541667&name=凌波门湖山咖啡',
      }
    ]
  },
  {
    id: 'q2',
    sender: 'user',
    content: '我们在武汉音乐学院附近，晚饭想吃顿漂亮饭，预算人均 100 左右。并且再推荐街道口附近的漂亮饭，多几个备选。',
  },
  {
    id: 'a2',
    sender: 'kora',
    content: 'dong, 搜完了 —— 说实话武音这一片正经“漂亮饭”餐厅不算多（周围偏老城生活区 + 大学），但我给你扒到一家非常对味的，正好卡在你人均 100 的预算：',
    mapCards: [
      {
        name: '隐居伴山·花园餐厅（昙华林山顶店）',
        rating: 4.6,
        price: 111,
        location: '昙华林山顶',
        description: '【强烈推荐 🌟】这家就是为“漂亮饭”生的 —— 藏在昙华林山顶的花园西餐厅，评分全区最高。有花园、有洋房氛围，晚上灯一亮，拍照氛围拉满，女生一般都吃这套。人均 111，基本就在你预算线上。而且离武音就一站路，顺路。',
        link: 'https://uri.amap.com/marker?position=114.311097,30.552773&name=隐居伴山花园餐厅',
      }
    ]
  },
  {
    id: 'a2-advice',
    sender: 'kora',
    content: '💡 **KORA 说实话的建议：**\n想吃真正“漂亮饭” ➔ 还是回你上一个的 **隐居伴山(昙华林)**，花园洋房那氛围街道口给不了，而且才隔几站。\n\n至于你想看的**街道口**附近，跟你交个底 —— 街道口这一片说实话不是“漂亮饭”的强区。它是华师武大的学生商圈，主推性价比学生餐。我绝不给你硬凑评分 3 点几的烂店充数。能拿得出手的只有这两家：',
    mapCards: [
      {
        name: '爱丽丝牛排西餐厅（银泰创意城店）',
        rating: 4.3,
        price: 87,
        location: '广埠屯银泰 8 楼',
        description: '街道口一带评分最高的西餐，商场里有空调、环境体面，牛排+意面套餐做得像模像样。想在街道口就近吃、图个凉快体面，它是这片最稳的选择。',
        link: 'https://uri.amap.com/marker?position=114.356871,30.526464&name=爱丽丝牛排西餐厅',
      },
      {
        name: 'REX 雷克斯意式披萨餐厅（武大店）',
        rating: 4.6,
        price: 59,
        location: '广埠屯',
        description: '正经意式手工披萨小馆，武大学生和文青都爱。氛围偏休闲小资、不隆重，但味道实在，人均才 59。想要轻松、不那么"正式漂亮"的约会餐，这家很对。',
        link: 'https://uri.amap.com/marker?position=114.364017,30.526378&name=REX 雷克斯意式披萨餐厅',
      }
    ]
  },
  {
    id: 'q3',
    sender: 'user',
    content: '好，推荐几家楚河汉街那边的漂亮饭吧！',
  },
  {
    id: 'a3',
    sender: 'kora',
    content: 'dong, 好嘞 —— 汉街这才是武汉“漂亮饭”的主场！精致约会餐厅密度全城数一数二，而且全在商场檐廊里，大热天走过去也不遭罪。帮你挑出真正适合约会、人均 100 上下的，剔除了披萨快餐和沙拉轻食那些凑数的：',
    mapCards: [
      {
        name: '秀玉 coffee&kitchen（凯德 1818 店）',
        rating: 4.5,
        price: 73,
        location: '凯德 1818 B1',
        description: '【首推 🌟】汉街这片性价比最漂亮的一家。西餐+咖啡复合空间，环境精致文艺、灯光氛围好，女生很吃这套。人均才 73，预算内还有余量可以点得丰盛。想要“漂亮又不肉疼”，它是我第一推。',
        link: 'https://uri.amap.com/marker?position=114.339632,30.552366&name=秀玉 coffee&kitchen',
      },
      {
        name: '豪客来（万达楚河汉街店）',
        rating: 4.4,
        price: 77,
        location: '汉街步行街',
        description: '就在汉街步行街里，牛排西餐，环境体面、上菜有仪式感。人均 77，稳妥不踩雷。位置好找、逛汉街顺路进去吃，动线最舒服的一家。',
        link: 'https://uri.amap.com/marker?position=114.339609,30.557436&name=豪客来楚河汉街店',
      },
      {
        name: '武汉万达嘉华酒店·美食汇西餐厅',
        rating: 4.3,
        price: 144,
        location: '中北路',
        description: '五星酒店里的西餐厅，环境是这几家里最“高级漂亮”的，想给女朋友一点仪式感就选它。人均 144 略超你预算，但换来的是酒店级的环境和服务。想隆重一点，值得。',
        link: 'https://uri.amap.com/marker?position=114.345847,30.552284&name=万达嘉华美食汇西餐厅',
      }
    ]
  }
];

export const HOW_TO_USE = [
  {
    step: '01',
    title: '下载 Telegram',
    desc: '在 App Store 或 Google Play 下载 Telegram 客户端，支持手机与电脑端。',
    icon: '📱'
  },
  {
    step: '02',
    title: '搜索 @Kora_china_bot',
    desc: '在搜索栏直接输入 @Kora_china_bot 或点击专属链接一键跳转到聊天界面。',
    icon: '🔍'
  },
  {
    step: '03',
    title: '随时随地，即刻开聊',
    desc: '发送您当前所在的城市或具体要求，像向熟人提问一样轻松对话，开始探索！',
    icon: '✨'
  }
];
