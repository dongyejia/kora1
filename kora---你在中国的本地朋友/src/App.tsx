import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  MapPin,
  UtensilsCrossed,
  Navigation,
  Compass,
  AlertTriangle,
  HelpCircle,
  Check,
  X,
  ArrowRight,
  MessageCircle,
  Send,
  ExternalLink,
  Copy,
  Users,
  Award,
  BookOpen,
  ChevronRight,
  QrCode,
  Coffee,
  Map,
  Languages
} from 'lucide-react';
import { CAPABILITIES, COMPARISONS, CHAT_STEPS, HOW_TO_USE } from './data';

// Import our generated assets
const KORA_AVATAR = '/src/assets/images/kora_avatar_1782971135141.jpg';
const YANJU_REST_IMG = '/src/assets/images/yanjubanshan_restaurant_1782971122120.jpg';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dating' | 'beauty' | 'hanstreet'>('dating');
  const [copiedText, setCopiedText] = useState(false);
  const [activeCapDetail, setActiveCapDetail] = useState<string | null>(null);

  // Filter messages for the chat simulator based on active tab
  const getFilteredMessages = () => {
    if (activeTab === 'dating') {
      return CHAT_STEPS.slice(0, 4); // Wuhan hot weather dating
    } else if (activeTab === 'beauty') {
      return CHAT_STEPS.slice(4, 7); // Wuhan Conservatory & Jiedaokou 
    } else {
      return [CHAT_STEPS[7]]; // Chuhe Hanstreet
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText('@Kora_china_bot');
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-brand-gold selection:text-brand-charcoal overflow-x-hidden bg-brand-cream text-brand-charcoal">
      
      {/* 🟢 TOP EDITORIAL BAR */}
      <div className="w-full bg-brand-charcoal text-brand-cream text-xs py-2 px-4 flex justify-between items-center tracking-wider font-mono border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>KORA ACTIVE IN CHINA</span>
        </div>
        <div className="hidden md:block">SELECTIVE LOCAL COMPANION FOR SOUL EXPLORERS</div>
        <div>v1.2 // PERSISTENT & CURATED</div>
      </div>

      {/* 🟢 STICKY HEADER */}
      <header className="sticky top-0 z-40 premium-glass backdrop-blur-md border-b border-brand-charcoal/5 px-6 py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img 
              src={KORA_AVATAR} 
              alt="Kora Avatar" 
              className="w-10 h-10 rounded-full border border-brand-charcoal/10 object-cover"
            />
            <div>
              <span className="font-serif font-bold text-lg tracking-tight">KORA</span>
              <span className="ml-2 font-mono text-[10px] text-brand-gold border border-brand-gold/30 px-1.5 py-0.5 rounded-full">本地朋友</span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-charcoal/70">
            <a href="#about" className="hover:text-brand-charcoal transition-colors">关于Kora</a>
            <a href="#capabilities" className="hover:text-brand-charcoal transition-colors">核心能力</a>
            <a href="#comparison" className="hover:text-brand-charcoal transition-colors">独特差异</a>
            <a href="#playground" className="hover:text-brand-charcoal transition-colors">对话实测</a>
            <a href="#guide" className="hover:text-brand-charcoal transition-colors">新手指南</a>
          </nav>

          <div>
            <a 
              href="https://t.me/Kora_china_bot" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-brand-charcoal text-white hover:bg-brand-gold hover:text-brand-charcoal transition-all duration-300 text-xs font-semibold tracking-wider uppercase shadow-sm flex items-center gap-1.5"
            >
              <span>立即探索</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* 🟢 HERO SECTION: 3秒抓住眼球 */}
      <section id="about" className="relative pt-16 pb-24 px-6 overflow-hidden">
        {/* Subtle decorative circles to give it premium background */}
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-10 -left-20 w-[400px] h-[400px] rounded-full bg-brand-terracotta/5 blur-[100px] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-charcoal/5 border border-brand-charcoal/10 text-xs font-medium text-brand-charcoal/80 mb-6"
          >
            <span className="text-brand-terracotta">🇨🇳</span> 跨越东西方审美的本地生活AI助手
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-brand-charcoal leading-[1.1] mb-8"
          >
            KORA —— <br className="sm:hidden" />
            你在中国的 <span className="italic font-normal text-brand-gold relative">“本地朋友”</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-2xl text-brand-charcoal/80 max-w-3xl mx-auto leading-relaxed font-sans mb-12"
          >
            “不编造地址，不堆砌无脑推荐，<br className="sm:hidden" />
            像一个地道、有品位的好友，只给你最精选的 <span className="font-semibold text-brand-charcoal border-b-2 border-brand-gold">2-3个优质选择</span>。”
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <a
              href="https://t.me/Kora_china_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-charcoal text-white text-sm font-semibold hover:bg-brand-gold hover:text-brand-charcoal hover:-translate-y-0.5 transition-all duration-300 shadow-md flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>在 Telegram 上与 Kora 对话</span>
            </a>
            
            <a
              href="#playground"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-brand-charcoal border border-brand-charcoal/15 text-sm font-medium hover:bg-brand-charcoal/5 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span>查看真实对话演示</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Persona Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-16 text-left max-w-4xl mx-auto rounded-3xl p-8 bg-white border border-brand-charcoal/5 shadow-xl flex flex-col md:flex-row gap-8 items-center"
          >
            <div className="relative flex-shrink-0">
              <img 
                src={KORA_AVATAR} 
                alt="Kora Portrait" 
                className="w-24 h-24 md:w-32 md:h-32 rounded-2xl object-cover border-2 border-brand-gold shadow-md"
              />
              <div className="absolute -bottom-2 -right-2 bg-brand-charcoal text-white text-[10px] font-mono px-2 py-1 rounded-md">
                FOUNDER LIKENESS
              </div>
            </div>
            
            <div>
              <div className="font-serif text-xl font-bold mb-2">关于 KORA 的人设灵感：</div>
              <p className="text-sm text-brand-charcoal/70 leading-relaxed mb-4">
                Kora 的灵魂来自于一个在中国、瑞士、英国之间长大的中国女生 —— 走过世界，口味高度国际化，但在中国实打实生活了数十年。她不仅对高端审美与地道风味有着极致的追求，更深深懂得中西方文化碰撞下的细微偏好，知道真正高级的生活方式是什么样的。
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] bg-brand-gold/10 text-brand-charcoal/80 font-mono px-3 py-1 rounded-full">🇨🇳 国际化视野</span>
                <span className="text-[11px] bg-brand-gold/10 text-brand-charcoal/80 font-mono px-3 py-1 rounded-full">🇨🇭 经典欧洲审美</span>
                <span className="text-[11px] bg-brand-gold/10 text-brand-charcoal/80 font-mono px-3 py-1 rounded-full">🇬🇧 地道英伦腔调</span>
                <span className="text-[11px] bg-brand-terracotta/10 text-brand-terracotta font-mono px-3 py-1 rounded-full">🔥 100% 懂中国本土</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 🟢 核心能力 (我能帮你干嘛) */}
      <section id="capabilities" className="py-24 px-6 bg-brand-charcoal text-white relative">
        <div className="absolute top-10 left-1/3 w-[300px] h-[300px] rounded-full bg-brand-gold/10 blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="font-mono text-brand-gold text-xs tracking-widest uppercase block mb-3">WHAT KORA CAN DO FOR YOU</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold mb-4">我能帮你做些什么？</h2>
            <p className="text-brand-muted max-w-xl mx-auto text-sm sm:text-base">
              不再是照搬死板的旅游攻略。无论你是追求极致口味的吃货，还是需要在中国生活的探险家，我都已经打通了本土的脉络。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPABILITIES.map((cap) => (
              <motion.div
                key={cap.id}
                whileHover={{ y: -8 }}
                onClick={() => setActiveCapDetail(activeCapDetail === cap.id ? null : cap.id)}
                className="cursor-pointer group p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-brand-gold/40 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between min-h-[300px]"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-4xl filter drop-shadow-md group-hover:scale-110 transition-transform duration-300">{cap.icon}</span>
                    <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded-md bg-white/10 text-brand-gold uppercase">
                      {cap.badge}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-3 group-hover:text-brand-gold transition-colors">{cap.title}</h3>
                  <p className="text-xs text-white/60 leading-relaxed mb-6">{cap.desc}</p>
                </div>

                <div className="space-y-2 pt-4 border-t border-white/5">
                  {cap.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] text-white/80">
                      <span className="w-1 h-1 rounded-full bg-brand-gold"></span>
                      <span>{feat}</span>
                    </div>
                  ))}
                  <div className="text-[10px] text-brand-gold mt-2 font-medium flex items-center gap-1">
                    <span>点击查看全部</span>
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Detail drawer/panel triggered on card click */}
          <AnimatePresence>
            {activeCapDetail && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-8 p-8 rounded-3xl bg-white/5 border border-white/10 overflow-hidden"
              >
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-serif text-lg font-bold text-brand-gold">
                    {CAPABILITIES.find(c => c.id === activeCapDetail)?.title} — 深度功能解密
                  </h4>
                  <button 
                    onClick={() => setActiveCapDetail(null)}
                    className="p-1 rounded-full hover:bg-white/10 text-white/60 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {CAPABILITIES.find(c => c.id === activeCapDetail)?.features.map((feat, i) => (
                    <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-white/80 leading-normal">{feat}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 🟢 差异对比 (为什么不用百度/小红书/ChatGPT) */}
      <section id="comparison" className="py-24 px-6 bg-brand-cream relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-mono text-brand-gold text-xs tracking-widest uppercase block mb-3">WHY KORA IS EXCLUSIVE</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold mb-4">我跟别的 AI 有什么不一样？</h2>
            <p className="text-brand-muted max-w-xl mx-auto text-sm">
              在良莠不齐的信息海洋里，Kora 像《Vogue》的主编挑选服饰一样去挑选地点，绝不无脑堆砌结果。
            </p>
          </div>

          {/* Desktop/Tablet comparison table */}
          <div className="hidden md:block overflow-hidden rounded-3xl bg-white border border-brand-charcoal/5 shadow-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-charcoal text-white">
                  <th className="p-6 font-serif text-base font-semibold">维度对比</th>
                  <th className="p-6 font-serif text-base font-semibold text-brand-gold bg-brand-charcoal/95 border-x border-white/5">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-brand-gold"></span>
                      <span>KORA (你的本地闺蜜)</span>
                    </div>
                  </th>
                  <th className="p-6 font-sans text-sm font-medium text-white/70">传统 AI (ChatGPT/Claude等)</th>
                  <th className="p-6 font-sans text-sm font-medium text-white/70">地图软件 / 点评软件</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-charcoal/5">
                {COMPARISONS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-brand-gold/5 transition-colors">
                    <td className="p-6 font-semibold text-sm text-brand-charcoal">{row.feature}</td>
                    <td className="p-6 text-sm bg-brand-gold/5 border-x border-brand-gold/10 font-medium">
                      <div className="flex items-start gap-2 text-brand-charcoal">
                        <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{row.kora.text}</span>
                      </div>
                    </td>
                    <td className="p-6 text-sm text-brand-charcoal/70">{row.traditionalAI}</td>
                    <td className="p-6 text-sm text-brand-charcoal/70">{row.mapApps}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile responsive comparison cards */}
          <div className="block md:hidden space-y-6">
            {COMPARISONS.map((row, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-brand-charcoal/5 shadow-md">
                <h3 className="font-bold text-base text-brand-charcoal mb-4 border-b border-brand-charcoal/5 pb-2">
                  {row.feature}
                </h3>
                <div className="space-y-4">
                  <div className="bg-brand-gold/5 p-4 rounded-xl border border-brand-gold/15">
                    <div className="text-xs font-mono text-brand-gold uppercase tracking-wider mb-1">✨ Kora 表现</div>
                    <div className="text-sm font-medium text-brand-charcoal flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{row.kora.text}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-mono text-brand-charcoal/40 uppercase tracking-wider mb-1">Traditional AI</div>
                    <p className="text-xs text-brand-charcoal/70">{row.traditionalAI}</p>
                  </div>
                  <div>
                    <div className="text-xs font-mono text-brand-charcoal/40 uppercase tracking-wider mb-1">地图 / 点评 APP</div>
                    <p className="text-xs text-brand-charcoal/70">{row.mapApps}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Highlight icons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            <div className="bg-white p-6 rounded-2xl border border-brand-charcoal/5 flex items-start gap-4 shadow-sm">
              <div className="p-3 rounded-xl bg-brand-gold/10 text-brand-gold">
                <Navigation className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm mb-1">独家高德真实 API 接入</h4>
                <p className="text-xs text-brand-charcoal/60 leading-relaxed">
                  不再遇到传统AI胡编乱造地址的窘境。一键唤醒本地高德，地址、规划、位置直达。
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-brand-charcoal/5 flex items-start gap-4 shadow-sm">
              <div className="p-3 rounded-xl bg-brand-terracotta/10 text-brand-terracotta">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm mb-1">避开所有“游客陷阱”</h4>
                <p className="text-xs text-brand-charcoal/60 leading-relaxed">
                  Kora 维护了一份全中国各大城市的“游客陷阱、高价宰客黑名单”，全人工审核，绝不踩雷。
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-brand-charcoal/5 flex items-start gap-4 shadow-sm sm:col-span-2 lg:col-span-1">
              <div className="p-3 rounded-xl bg-brand-olive/10 text-brand-olive">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm mb-1">主编级别的品质把关</h4>
                <p className="text-xs text-brand-charcoal/60 leading-relaxed">
                  比起冷冰冰的推荐算法，Kora 的判断带着鲜明、纯粹的高要求，像老饕一样只推珍藏。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🟢 真实对话展示 (建立信任感) */}
      <section id="playground" className="py-24 px-6 bg-brand-charcoal text-white relative">
        <div className="absolute top-1/2 left-10 w-[400px] h-[400px] rounded-full bg-brand-terracotta/5 blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-mono text-brand-gold text-xs tracking-widest uppercase block mb-3">REAL CONVERSATION DISPLAY</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold mb-4">感受真实的 Kora 温度</h2>
            <p className="text-brand-muted max-w-xl mx-auto text-sm">
              以武汉的高温避暑约会为例，点击下方标签页，看看 Kora 是如何见招拆招、规划完美行程的。
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Tab switch buttons */}
            <div className="lg:col-span-3 space-y-3">
              <div className="text-xs font-mono text-brand-gold/60 tracking-wider uppercase mb-2">对话主题场景：</div>
              
              <button
                onClick={() => setActiveTab('dating')}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between ${
                  activeTab === 'dating'
                    ? 'bg-brand-gold text-brand-charcoal border-brand-gold shadow-md shadow-brand-gold/10 font-semibold scale-[1.02]'
                    : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Coffee className="w-4 h-4" />
                  <span className="text-sm">武汉避暑约会一日线</span>
                </div>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveTab('beauty')}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between ${
                  activeTab === 'beauty'
                    ? 'bg-brand-gold text-brand-charcoal border-brand-gold shadow-md shadow-brand-gold/10 font-semibold scale-[1.02]'
                    : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <UtensilsCrossed className="w-4 h-4" />
                  <span className="text-sm">武音 & 街道口“漂亮饭”</span>
                </div>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveTab('hanstreet')}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between ${
                  activeTab === 'hanstreet'
                    ? 'bg-brand-gold text-brand-charcoal border-brand-gold shadow-md shadow-brand-gold/10 font-semibold scale-[1.02]'
                    : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Compass className="w-4 h-4" />
                  <span className="text-sm">楚河汉街高奢甄选</span>
                </div>
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Tips */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-xs text-white/50 leading-relaxed mt-6">
                💡 **心法提示：** <br />
                Kora 不推滥竽充数的餐厅（例如评分3.x或过度商业包装的铺子）。只扒最能惊艳另一半的落脚点。
              </div>
            </div>

            {/* Telegram Simulator Screen */}
            <div className="lg:col-span-9">
              <div className="w-full rounded-3xl overflow-hidden bg-[#181818] border border-white/10 shadow-2xl">
                {/* Header of Simulated App */}
                <div className="bg-[#242424] px-6 py-4 flex justify-between items-center border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <img 
                      src={KORA_AVATAR} 
                      alt="Kora Bot avatar" 
                      className="w-10 h-10 rounded-full border border-white/10 object-cover"
                    />
                    <div>
                      <div className="font-semibold text-sm flex items-center gap-1.5">
                        <span>Kora Local Bot</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      </div>
                      <span className="text-xs text-white/40 font-mono">@Kora_china_bot</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-white/40 text-xs font-mono">
                    <span className="bg-white/5 px-2.5 py-1 rounded-md">Telegram</span>
                  </div>
                </div>

                {/* Chat Message Box */}
                <div className="p-6 space-y-6 max-h-[600px] overflow-y-auto no-scrollbar bg-[#111] bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.4 }}
                      className="space-y-6"
                    >
                      {getFilteredMessages().map((msg, i) => (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                        >
                          {/* Sender name & time */}
                          <div className="text-[10px] text-white/30 font-mono mb-1.5 px-1">
                            {msg.sender === 'user' ? 'YOU' : 'KORA BOT'}
                          </div>

                          {/* Bubble */}
                          <div
                            className={`p-4 sm:p-5 rounded-2xl max-w-[85%] text-sm leading-relaxed ${
                              msg.sender === 'user'
                                ? 'bg-brand-gold text-brand-charcoal font-medium rounded-tr-none'
                                : 'bg-[#1E1E1E] text-white/90 border border-white/5 rounded-tl-none'
                            }`}
                          >
                            <p className="whitespace-pre-line">
                              {msg.content}
                            </p>
                          </div>

                          {/* Map Recommendations rendered visually */}
                          {msg.mapCards && msg.mapCards.length > 0 && (
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-[90%]">
                              {msg.mapCards.map((card, cardIdx) => {
                                const isYanju = card.name.includes('隐居伴山');
                                return (
                                  <motion.div
                                    key={cardIdx}
                                    whileHover={{ scale: 1.01 }}
                                    className="bg-[#242424] rounded-2xl border border-white/10 overflow-hidden flex flex-col justify-between"
                                  >
                                    <div>
                                      {/* Image section if it's the beautiful garden restaurant 隐居伴山 */}
                                      {isYanju && (
                                        <div className="relative h-44 w-full overflow-hidden">
                                          <img
                                            src={YANJU_REST_IMG}
                                            alt={card.name}
                                            className="w-full h-full object-cover"
                                          />
                                          <div className="absolute top-2 right-2 bg-brand-terracotta text-white text-[9px] font-mono uppercase px-2 py-0.5 rounded-full tracking-wider font-semibold">
                                            高奢约会圣地
                                          </div>
                                        </div>
                                      )}

                                      <div className="p-5">
                                        <div className="flex justify-between items-start gap-2 mb-2">
                                          <h5 className="font-serif font-bold text-base text-brand-gold">
                                            {card.name}
                                          </h5>
                                          <span className="text-[11px] bg-brand-gold/10 text-brand-gold font-mono px-2 py-0.5 rounded-md flex-shrink-0">
                                            ★ {card.rating}
                                          </span>
                                        </div>

                                        <div className="flex items-center gap-3 text-xs text-white/50 mb-3 font-mono">
                                          <span className="flex items-center gap-1">
                                            <MapPin className="w-3 h-3" />
                                            {card.location}
                                          </span>
                                          <span>•</span>
                                          <span>人均 ¥{card.price}</span>
                                        </div>

                                        <p className="text-xs text-white/70 leading-relaxed italic">
                                          "{card.description}"
                                        </p>
                                      </div>
                                    </div>

                                    {/* Footer with Amap linkage */}
                                    <div className="p-4 bg-[#1E1E1E] border-t border-white/5 flex justify-between items-center">
                                      <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                        高德直连可用
                                      </span>
                                      <a
                                        href={card.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-gold hover:text-white transition-colors"
                                      >
                                        <span>高德地图导航</span>
                                        <ExternalLink className="w-3 h-3" />
                                      </a>
                                    </div>
                                  </motion.div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Chat Footer */}
                <div className="p-4 bg-[#242424] border-t border-white/5 flex items-center gap-3">
                  <div className="flex-1 bg-[#1A1A1A] text-white/40 text-xs px-4 py-3 rounded-full border border-white/5 select-none">
                    Kora 的解答不含商业竞价，品质由你校验
                  </div>
                  <button className="p-3 bg-brand-gold text-brand-charcoal rounded-full hover:bg-white hover:text-brand-charcoal transition-all">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 🟢 怎么用（3步上手） */}
      <section id="guide" className="py-24 px-6 bg-brand-cream relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-mono text-brand-gold text-xs tracking-widest uppercase block mb-3">GET STARTED IN SECONDS</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold mb-4">如何开始使用？</h2>
            <p className="text-brand-muted max-w-xl mx-auto text-sm">
              只需 3 步极简操作，你就可以将中国顶尖的 AI 本地向导装进口袋。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            {/* Horizontal line for desktop flow */}
            <div className="hidden md:block absolute top-[68px] left-[15%] right-[15%] h-0.5 bg-brand-charcoal/5 -z-10"></div>

            {HOW_TO_USE.map((item, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-3xl border border-brand-charcoal/5 shadow-lg relative overflow-hidden group hover:border-brand-gold/50 transition-all duration-300"
              >
                {/* Step indicator */}
                <div className="absolute top-4 right-6 font-mono text-4xl sm:text-5xl font-black text-brand-gold/15 select-none">
                  {item.step}
                </div>

                <div className="w-14 h-14 rounded-2xl bg-brand-gold/10 text-brand-gold flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>

                <h3 className="font-serif text-xl font-bold mb-3 text-brand-charcoal">{item.title}</h3>
                <p className="text-xs sm:text-sm text-brand-charcoal/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🟢 行动召唤 (引导去试试) */}
      <section className="py-20 px-6 bg-brand-charcoal text-white text-center relative overflow-hidden">
        {/* Abstract design elements to give it luxurious magazine feel */}
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_bottom,rgba(0,0,0,0.3),rgba(18,18,18,0.9))] pointer-events-none z-10"></div>
        <div className="absolute -top-24 right-1/4 w-[600px] h-[300px] bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto relative z-20">
          <span className="font-mono text-brand-gold text-xs tracking-widest uppercase block mb-4">JOIN THE EXCLUSIVE LIST</span>
          <h2 className="font-serif text-4xl sm:text-6xl font-bold mb-6 tracking-tight">现在就去找 KORA 聊天</h2>
          <p className="text-white/70 max-w-xl mx-auto text-sm sm:text-base leading-relaxed mb-10">
            不用注册，没有繁琐步骤。像给朋友发微信一样，输入你想要的，剩下的交给我。
          </p>

          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white/5 border border-white/10 p-2 rounded-2xl sm:rounded-full w-full max-w-lg mx-auto">
            <div className="flex items-center gap-2.5 px-4 py-2 w-full text-left">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-mono text-xs text-white/80">Kora Bot ID:</span>
              <span className="font-mono text-xs font-semibold text-brand-gold">@Kora_china_bot</span>
            </div>
            <button
              onClick={handleCopyPrompt}
              className="w-full sm:w-auto shrink-0 bg-brand-gold text-brand-charcoal hover:bg-white transition-colors duration-300 px-6 py-3 rounded-xl sm:rounded-full text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-1.5"
            >
              {copiedText ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>已复制ID</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>复制机器人ID</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-12">
            <a
              href="https://t.me/Kora_china_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-brand-charcoal hover:bg-brand-gold hover:text-brand-charcoal transition-all duration-300 font-bold px-10 py-5 rounded-full text-sm tracking-wide shadow-xl group"
            >
              <span>直达 Telegram 聊天框</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </a>
          </div>

          {/* QR Code fallback */}
          <div className="mt-16 pt-12 border-t border-white/10 max-w-md mx-auto flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="w-24 h-24 bg-white p-2 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
              <QrCode className="w-full h-full text-brand-charcoal" />
            </div>
            <div className="text-left">
              <h4 className="font-serif font-bold text-sm text-brand-gold mb-1">手机扫码一键直达</h4>
              <p className="text-xs text-white/50 leading-relaxed">
                扫码直接拉起 Telegram 软件并与 Kora 开始对话。无额外学习成本，极速响应。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 🟢 FOOTER */}
      <footer className="bg-[#0e0e0e] text-white/40 text-xs py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <img 
              src={KORA_AVATAR} 
              alt="Kora" 
              className="w-8 h-8 rounded-full border border-white/10 object-cover"
            />
            <div>
              <span className="font-serif font-semibold text-white tracking-wider block">KORA BOT</span>
              <span className="text-[10px] font-mono text-brand-gold">你在中国的本地朋友 // YOUR LOCAL CHINA COMPANION</span>
            </div>
          </div>
          
          <div className="flex gap-6">
            <a href="https://t.me/Kora_china_bot" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Telegram</a>
            <span>•</span>
            <a href="#about" className="hover:text-white transition-colors">关于本站</a>
            <span>•</span>
            <span className="font-mono">© 2026 KORA INC. ALL RIGHTS RESERVED</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
