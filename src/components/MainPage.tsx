import { motion, AnimatePresence } from 'motion/react';
import { Menu, ChevronRight, Lock, X } from 'lucide-react';
import { useState } from 'react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] } }
};

export default function MainPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.div 
      className="min-h-screen bg-brand-black flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 bg-brand-black/80 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center transition-all">
        <div className="flex items-center">
           <img src="https://joimage.uk/to/z/logo1.webp" alt="Pioneer Labs" className="h-[28px] md:h-[36px] object-contain" />
        </div>
        <button 
          onClick={() => setIsMenuOpen(true)}
          className="text-gray-400 hover:text-white transition-colors p-2"
        >
          <Menu size={28} />
        </button>
      </header>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="fixed inset-0 z-50 bg-brand-black/95 backdrop-blur-xl flex flex-col px-6 py-6"
          >
            <div className="flex justify-end mb-12">
              <button onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white p-2">
                <X size={32} />
              </button>
            </div>
            
            <div className="flex flex-col space-y-8 max-w-3xl mx-auto w-full flex-1 justify-center pb-20">
              <div className="text-sm font-mono text-brand-accent-light tracking-widest border-b border-white/10 pb-4 mb-4">PROJECT MENU</div>
              
              <button 
                onClick={() => { setIsMenuOpen(false); onNavigate('sub'); }}
                className="group flex flex-col items-start text-left space-y-2 hover:translate-x-4 transition-transform duration-300"
              >
                <div className="text-brand-accent-light font-mono text-xs tracking-widest">ACTIVE // CLR-1</div>
                <h3 className="text-3xl md:text-5xl font-light text-white group-hover:text-brand-accent-light transition-colors">Thalassa Biologics</h3>
                <p className="text-sm text-gray-400 font-light mt-2">우로보로스 프로젝트</p>
              </button>

              <div className="flex flex-col items-start text-left space-y-2 opacity-20 blur-md cursor-not-allowed pt-6 pointer-events-none select-none">
                <div className="flex items-center space-x-3 text-red-500 font-mono text-xs tracking-widest">
                  <Lock size={12}/>
                  <span>LOCKED // CLR-5</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-light text-gray-500">Aeterna Cryo-Tech</h3>
                <p className="text-sm text-gray-500 mt-2 font-light">NIFLHEIM - 현장 접근 불가</p>
              </div>

              <div className="flex flex-col items-start text-left space-y-2 opacity-20 blur-md cursor-not-allowed pt-6 pointer-events-none select-none">
                <div className="flex items-center space-x-3 text-yellow-600 font-mono text-xs tracking-widest">
                  <Lock size={12}/>
                  <span>PENDING</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-light text-gray-500">Singularity Aero</h3>
                <p className="text-sm text-gray-500 mt-2 font-light">ELYSIUM - 궤도상 프로젝트 개발 중</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-20 space-y-40">
        
        {/* Section 1: Hero */}
        <motion.section 
          className="flex flex-col items-start md:items-center justify-center md:text-center space-y-8 pt-10 md:pt-24"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants} className="text-brand-accent-light font-mono text-sm tracking-widest uppercase">
            Initiative for a Better Tomorrow
          </motion.div>
          <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-white leading-tight">
            Beyond <span className="font-semibold text-brand-accent-light">Evolution</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-gray-400 text-base md:text-xl font-light max-w-2xl leading-relaxed text-left md:text-center">
            한계를 초월하는 기술, 인류의 새로운 지평을 엽니다. 파이오니어 랩스는 생명, 극한, 그리고 우주를 아우르는 혁신으로 미래를 설계합니다.
          </motion.p>
        </motion.section>

        {/* Section 2: About Us */}
        <motion.section 
          className="space-y-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants} className="text-left md:text-center">
            <h2 className="text-2xl md:text-3xl font-light tracking-widest text-white uppercase mb-6">Corporate Structure</h2>
            <div className="w-12 h-[1px] bg-brand-accent-light md:mx-auto mb-8"></div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-brand-charcoal border border-white/5 p-8 md:p-16">
             <div className="flex flex-col items-center space-y-8 text-sm md:text-base text-gray-400 text-center font-mono">
               <div className="border border-brand-accent-light px-8 py-4 bg-brand-accent-light/5 text-white font-sans tracking-[0.1em]">
                 PIONEER LABS
               </div>
               <div className="w-[1px] h-12 bg-white/20"></div>
               <div className="flex flex-col md:flex-row gap-8 md:gap-16 w-full justify-center">
                 
                 <div className="flex flex-col items-center flex-1 relative">
                   <div className="w-[1px] h-8 bg-white/20 md:hidden block"></div>
                   <div className="hidden md:block absolute -top-8 left-1/2 w-full h-[1px] bg-white/20 origin-left"></div>
                   <div className="border border-white/10 px-4 py-3 rounded-sm mb-3 w-full max-w-[240px] bg-black/50">Thalassa Biologics</div>
                   <span className="text-xs text-gray-500 uppercase tracking-widest">TARTARUS</span>
                 </div>

                 <div className="flex flex-col items-center flex-1">
                   <div className="w-[1px] h-8 bg-white/20 md:hidden block"></div>
                   <div className="border border-white/10 px-4 py-3 rounded-sm mb-3 w-full max-w-[240px] bg-black/50">Aeterna Cryo-Tech</div>
                   <span className="text-xs text-gray-500 uppercase tracking-widest">NIFLHEIM</span>
                 </div>

                 <div className="flex flex-col items-center flex-1 relative">
                   <div className="w-[1px] h-8 bg-white/20 md:hidden block"></div>
                   <div className="hidden md:block absolute -top-8 right-1/2 w-full h-[1px] bg-white/20 origin-right"></div>
                   <div className="border border-white/10 px-4 py-3 rounded-sm mb-3 w-full max-w-[240px] bg-black/50">Singularity Aero</div>
                   <span className="text-xs text-gray-500 uppercase tracking-widest">ELYSIUM</span>
                 </div>
               </div>
             </div>
          </motion.div>
        </motion.section>

        {/* Section 3: Project Trinity */}
        <motion.section 
          className="space-y-16 pb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants} className="text-left md:text-center">
            <h2 className="text-2xl md:text-3xl font-light tracking-widest text-white uppercase mb-6">Project Trinity</h2>
            <div className="w-12 h-[1px] bg-brand-accent-light md:mx-auto mb-8"></div>
            <p className="text-gray-400 font-light max-w-xl md:mx-auto text-lg">인류를 바꾸는 3대 프로젝트를 확인해보세요.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Card A */}
            <motion.div 
              variants={itemVariants}
              onClick={() => onNavigate('sub')}
              className="group cursor-pointer bg-brand-charcoal border border-white/10 p-8 flex flex-col justify-between min-h-[360px] hover:border-brand-accent-light/50 hover:bg-brand-accent/10 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-brand-accent-light scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></div>
              <div>
                <div className="flex items-center justify-between mb-6">
                   <div className="text-brand-accent-light font-mono text-xs tracking-widest uppercase">ACTIVE // CLR-1</div>
                </div>
                <h3 className="text-2xl text-white font-medium mb-4 group-hover:text-brand-accent-light transition-colors">Thalassa Biologics</h3>
                <p className="text-gray-400 text-base leading-relaxed font-light">심해 미생물 우로보로스를 활용한 만병통치약 및 영생의 단서 개발.</p>
              </div>
              <div className="flex items-center text-sm text-gray-400 group-hover:text-white mt-8 tracking-widest uppercase">
                <span>Access Database</span>
                <ChevronRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>

            {/* Card B */}
            <motion.div 
              variants={itemVariants}
              className="bg-brand-charcoal/30 border border-white/5 p-8 flex flex-col justify-between min-h-[360px] relative opacity-80 cursor-not-allowed"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                   <div className="text-red-800/80 font-mono text-xs tracking-widest uppercase">LOCKED // CLR-5</div>
                </div>
                <h3 className="text-2xl text-gray-500 font-medium mb-4">Aeterna Cryo-Tech</h3>
                <p className="text-gray-600 text-base leading-relaxed font-light">남극 부문. 절대영도 생명 유지 및 영구 동면 시스템.</p>
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-brand-black/70 backdrop-blur-sm">
                <div className="flex items-center space-x-2 bg-red-950/50 border border-red-900/50 text-red-500/90 font-mono text-xs px-4 py-2 tracking-widest rounded-sm">
                  <Lock size={14} />
                  <span>ACCESS DENIED</span>
                </div>
              </div>
            </motion.div>

            {/* Card C */}
            <motion.div 
              variants={itemVariants}
              className="bg-brand-charcoal/30 border border-white/5 p-8 flex flex-col justify-between min-h-[360px] relative opacity-80 cursor-not-allowed"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                   <div className="text-yellow-700/50 font-mono text-xs tracking-widest uppercase">PENDING</div>
                </div>
                <h3 className="text-2xl text-gray-500 font-medium mb-4">Singularity Aero</h3>
                <p className="text-gray-600 text-base leading-relaxed font-light">우주 부문. 궤도상 초고방사능 내성 강화 돌연변이 실험.</p>
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-brand-black/70 backdrop-blur-sm">
                <div className="bg-yellow-950/30 border border-yellow-800/30 text-yellow-600/70 font-mono text-xs px-4 py-2 tracking-widest rounded-sm">
                  IN DEVELOPMENT
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </main>
      
      <footer className="border-t border-white/5 py-12 text-center text-gray-600 text-xs font-mono tracking-widest px-6">
        &copy; 2126 PIONEER LABS INC. ALL RIGHTS RESERVED. <br className="md:hidden" />SECURE ENCRYPTED CONNECTION.
      </footer>
    </motion.div>
  );
}
