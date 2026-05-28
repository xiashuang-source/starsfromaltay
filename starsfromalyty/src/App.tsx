import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  Map, 
  Star, 
  BookOpen, 
  Info, 
  ChevronRight, 
  Telescope,
  History,
  Globe,
  Quote
} from 'lucide-react';
import { KAZAKH_STARS, StarData } from './constants';

const Section = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <section className={`min-h-screen py-20 px-6 md:px-20 max-w-7xl mx-auto flex flex-col justify-center ${className}`}>
    {children}
  </section>
);

const StarField = () => {
  const [stars, setStars] = useState<{ x: number, y: number, size: number, duration: string }[]>([]);
  
  useEffect(() => {
    const newStars = Array.from({ length: 100 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: `${Math.random() * 3 + 2}s`
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {stars.map((star, i) => (
        <div 
          key={i} 
          className="star" 
          style={{ 
            left: `${star.x}%`, 
            top: `${star.y}%`, 
            width: `${star.size}px`, 
            height: `${star.size}px`,
            '--duration': star.duration 
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
};

export default function App() {
  const [selectedStar, setSelectedStar] = useState<StarData | null>(null);
  const observatoryRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative">
      <StarField />
      
      {/* 1. Introduction */}
      <Section className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-gold tracking-[0.3em] uppercase text-sm mb-4 block">Astronomy as Survival</span>
          <h1 className="text-6xl md:text-8xl serif mb-8 leading-tight">
            作为生存手段的<br />
            <span className="italic">天文学</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            以哈萨克为例：当现代射电望远镜取代了肉眼观测，那些古老的地方性知识是否还有传承的必要？
          </p>
          <div className="mt-12 flex justify-center gap-6">
            <button className="px-8 py-3 border border-gold/30 rounded-full hover:bg-gold/10 transition-colors flex items-center gap-2">
              <Telescope size={18} /> 开启探索
            </button>
          </div>
        </motion.div>

        <div className="mt-32 grid md:grid-cols-3 gap-12">
          {[
            {
              title: "地方性知识的反思",
              desc: "知识是否一定要普遍？牧民的星空知识是否就是落后的？它是主流知识的一面镜子。",
              icon: <BookOpen className="text-gold" />
            },
            {
              title: "认知多样性",
              desc: "从不同角度看不同的人对世界的理解，揭示‘理解宇宙’的多种可能路径。",
              icon: <Globe className="text-gold" />
            },
            {
              title: "修正单一叙事",
              desc: "在全球化背景下，寻找那些面临消亡危机的知识，修正单一的文明叙事。",
              icon: <History className="text-gold" />
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="glass-card p-8"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* 2. Background */}
      <Section className="bg-white/5 backdrop-blur-sm">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-4xl serif mb-8 italic">为什么哈萨克需要探索？</h2>
            <div className="space-y-8">
              <div>
                <h4 className="text-gold uppercase text-xs tracking-widest mb-2">生存的定义</h4>
                <p className="text-slate-300">
                  生存不仅是物质意义上的“活着”，更是精神意义上的追求。在哈萨克草原，星空是连接大地与神灵的纽带。
                </p>
              </div>
              <div>
                <h4 className="text-gold uppercase text-xs tracking-widest mb-2">游牧经济结构</h4>
                <p className="text-slate-300">
                  游牧民族的迁徙、接羔、剪毛等生产活动完全依赖于对自然节奏的精准把握。星空就是他们的日历和导航仪。
                </p>
              </div>
              <div className="p-6 border-l-2 border-gold italic text-slate-400 bg-gold/5">
                “观星对游牧生存的影响，不仅在于指引方向，更在于建立了一种与宇宙共振的生活节奏。”
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="aspect-square rounded-full border border-gold/20 flex items-center justify-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-radial-gradient from-gold/10 to-transparent opacity-50" />
            <Compass size={120} className="text-gold/30 animate-pulse" />
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-3/4 h-3/4 border border-gold/10 rounded-full animate-[spin_20s_linear_infinite]" />
               <div className="w-1/2 h-1/2 border border-gold/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            </div>
          </motion.div>
        </div>
      </Section>

      {/* 3. Virtual Observatory */}
      <Section className="relative">
        <div className="text-center mb-16">
          <h2 className="text-5xl serif mb-4 italic">虚拟天文台</h2>
          <p className="text-slate-400">点击星辰，聆听哈萨克民族的星空叙事</p>
        </div>

        <div 
          ref={observatoryRef}
          className="relative w-full aspect-video glass-card overflow-hidden cursor-crosshair"
          style={{ background: 'radial-gradient(circle at 50% 50%, #0c1425 0%, #05070a 100%)' }}
        >
          {KAZAKH_STARS.map((star) => (
            <motion.button
              key={star.id}
              onClick={() => setSelectedStar(star)}
              className={`absolute rounded-full flex items-center justify-center transition-all ${selectedStar?.id === star.id ? 'ring-2 ring-gold ring-offset-4 ring-offset-sky-dark' : ''}`}
              style={{ 
                left: `${star.x}%`, 
                top: `${star.y}%`, 
                width: `${star.size * 4}px`, 
                height: `${star.size * 4}px`,
                backgroundColor: selectedStar?.id === star.id ? '#d4af37' : 'white',
                boxShadow: `0 0 ${star.size * 10}px rgba(255,255,255,0.5)`
              }}
              whileHover={{ scale: 1.5 }}
            >
              <div className="absolute -bottom-6 text-[10px] whitespace-nowrap opacity-50 uppercase tracking-tighter">
                {star.kazakhName}
              </div>
            </motion.button>
          ))}

          <AnimatePresence>
            {selectedStar && (
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                className="absolute right-0 top-0 h-full w-full md:w-1/3 bg-black/80 backdrop-blur-xl p-10 border-l border-gold/20 overflow-y-auto"
              >
                <button 
                  onClick={() => setSelectedStar(null)}
                  className="absolute top-6 right-6 text-slate-500 hover:text-white"
                >
                  关闭
                </button>
                <span className="text-gold text-xs tracking-widest uppercase mb-2 block">Star Profile</span>
                <h3 className="text-3xl serif mb-1 italic">{selectedStar.kazakhName}</h3>
                <p className="text-slate-500 text-sm mb-8">现代名称: {selectedStar.modernName}</p>
                
                <div className="space-y-8">
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-semibold mb-3 text-gold/80">
                      <Map size={16} /> 生存作用
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{selectedStar.role}</p>
                  </div>
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-semibold mb-3 text-gold/80">
                      <Quote size={16} /> 文化故事
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed italic">“{selectedStar.story}”</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!selectedStar && (
            <div className="absolute bottom-10 left-10 flex items-center gap-3 text-slate-500 text-xs uppercase tracking-widest">
              <Info size={14} /> 点击星点查看详细信息
            </div>
          )}
        </div>
      </Section>

      {/* 4. Philosophy & Comparison */}
      <Section>
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl serif mb-10 italic">自然观、宇宙观与宗教观</h2>
            <div className="space-y-12">
              <div className="relative pl-8 border-l border-gold/30">
                <h3 className="text-xl font-semibold mb-4">同一颗星在不同文明中的命运</h3>
                <p className="text-slate-400 leading-relaxed">
                  自然观、宇宙观和宗教观差异反映的文化差异。同一颗北极星，在哈萨克是铁柱，在其他文明中可能是神灵或导航点。
                </p>
              </div>
              <div className="relative pl-8 border-l border-gold/30">
                <h3 className="text-xl font-semibold mb-4">纵向对比：时间的刻度</h3>
                <p className="text-slate-400 leading-relaxed">
                  哈萨克族对天的认识不断变化，体现了文化的变化。例如北斗含义随时代从“狼”到“守望者”的演变。
                </p>
              </div>
              <div className="relative pl-8 border-l border-gold/30">
                <h3 className="text-xl font-semibold mb-4">横向对比：空间的叙事</h3>
                <p className="text-slate-400 leading-relaxed">
                  不同地方的人据自己的故事形成了对天空的不同认识，体现了文明本身对宗教信仰塑造的差异。
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="glass-card p-12 flex flex-col justify-center"
          >
            <Quote size={48} className="text-gold/20 mb-8" />
            <p className="text-2xl serif italic leading-relaxed mb-8">
              “由巫到礼，释礼归仁。从对星空的敬畏到对社会规则的建立，哈萨克人的天文学不仅是生存的工具，更是文明的基石。”
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-[1px] bg-gold" />
              <span className="text-xs tracking-widest uppercase text-gold">观念的反哺</span>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 text-center">
        <p className="text-slate-500 text-sm tracking-widest uppercase mb-4">哈萨克星空知识传承项目</p>
        <p className="text-slate-600 text-xs">© 2026 基于地方性知识的认知多样性研究</p>
      </footer>
    </div>
  );
}
