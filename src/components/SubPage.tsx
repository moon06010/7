import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, ChevronRight } from 'lucide-react';
import { characters, Character } from '../data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

interface SubPageProps {
  onBack: () => void;
  onSelectCharacter: (character: Character) => void;
}

export default function SubPage({ onBack, onSelectCharacter }: SubPageProps) {
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const tiers = [
    { tier: "Tier 1", name: "수송 및 관제 구역", desc: "중앙 관제실 / 도킹 베이 / 보안 무기고" },
    { tier: "Tier 2", name: "거주 및 의료 구역", desc: "개인 숙소 / 중앙 식당 및 라운지 / 메디컬 센터" },
    { tier: "Tier 3", name: "일반 연구 구역", desc: "해양 생물 실험실 / 유전자 분석실 / 대형 수조실" },
    { tier: "Tier 4", name: "동력 및 유지 보수 구역", desc: "지열 발전실 / 산소 및 정수 시스템 / 폐기물 처리장" },
    { tier: "Tier 5", name: "블랙 존", desc: "0등급 격리실 / 비밀 기록 보관소 / 심연의 통로" }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  const getSecurityLevelBadge = (level: number) => {
    switch(level) {
      case 1: return "bg-red-900/40 text-red-400 border-red-500/30";
      case 2: return "bg-yellow-900/30 text-yellow-500 border-yellow-500/30";
      case 4: return "bg-gray-800/60 text-gray-400 border-gray-600/40";
      default: return "bg-gray-800/60 text-gray-400 border-gray-600/40";
    }
  };

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-b from-black via-black to-[#05111e] flex flex-col text-gray-300"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20, transition: { duration: 0.5 } }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 bg-brand-black/90 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center">
        <button 
          onClick={onBack}
          className="p-3 -ml-3 mr-4 rounded-full hover:bg-white/10 transition-colors text-white group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        </button>
        <div className="flex flex-col">
          <span className="text-[10px] md:text-xs text-brand-accent-light flex items-center tracking-widest font-mono mb-1">
            <span className="w-1.5 h-1.5 bg-brand-accent-light rounded-full mr-2"></span>
            THALASSA BIOLOGICS
          </span>
          <span className="text-base md:text-lg font-light tracking-wide text-white">Project Ouroboros</span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-12 md:py-24 space-y-32">
        
        {/* Section 1: Overview */}
        <motion.section 
          className="text-left md:text-center pt-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-light text-white mb-8 tracking-tight">
            PROJECT OUROBOROS
          </motion.h1>
          <motion.div variants={itemVariants} className="inline-block border border-brand-accent-light/30 px-6 py-4 rounded-sm text-xs md:text-sm tracking-widest text-brand-accent-light mb-12 font-mono bg-brand-accent-light/5">
            "가장 깊은 심연에서, 영원히 무너지지 않는 생명을 조각하다."
          </motion.div>
          <motion.p variants={itemVariants} className="text-gray-400 leading-loose mx-auto max-w-3xl text-lg font-light">
            심해 10,900미터 아래 극한의 압력과 무광의 심연 속에서 발견된 미지의 생명 에너지. 
            탈라사 바이오로직스는 인간의 유전자 프레임을 초월하기 위해, 영원히 붕괴하고 재생하는 '우로보로스' 매커니즘을 우리 종의 미래로 편입시키고자 합니다. 
            진화는 목적지를 향하지 않습니다. 이제 우리가 목적지를 만듭니다.
          </motion.p>
        </motion.section>

        {/* Section 2: Target Entity */}
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 variants={itemVariants} className="text-2xl font-light tracking-widest border-b border-white/10 pb-6 mb-12 uppercase text-white/90">
            Target Entity <span className="text-brand-accent-light opacity-50 ml-2 text-sm font-mono">// 0등급 샘플</span>
          </motion.h2>
          
          <div className="flex flex-col md:flex-row gap-12 items-start bg-brand-charcoal border border-white/5 p-8 md:p-12">
            <motion.div variants={itemVariants} className="w-full md:w-1/3 flex justify-center">
              <div className="w-64 h-64 border border-white/10 flex items-center justify-center bg-black relative overflow-hidden group">
                <img src="https://joimage.uk/to/z/u1.webp" alt="Ouroboros" className="w-full h-full object-cover opacity-80 mix-blend-lighten" />
                
                {/* HUD Elements */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-white/40"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-white/40"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-white/40"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-white/40"></div>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="w-full md:w-2/3 space-y-6">
              <div className="font-mono text-sm space-y-4">
                <div className="flex border-b border-white/5 pb-3">
                  <span className="w-32 text-gray-500 uppercase">지정명</span>
                  <span className="flex-1 text-white">우로보로스 (OUROBOROS)</span>
                </div>
                <div className="flex border-b border-white/5 pb-3">
                  <span className="w-32 text-gray-500 uppercase">발견지</span>
                  <span className="flex-1 text-white">마리아나 해구</span>
                </div>
                <div className="flex border-b border-white/5 pb-3">
                  <span className="w-32 text-gray-500 uppercase">연구 기지</span>
                  <span className="flex-1 text-white">타르타로스 (TARTARUS)</span>
                </div>
                <div className="flex border-b border-white/5 pb-3">
                  <span className="w-32 text-gray-500 uppercase">생태 특성</span>
                  <span className="flex-1 text-brand-accent-light">세포 사멸 역전, 극한 환경 초적응</span>
                </div>
              </div>
              <div className="pt-4 text-gray-400 font-light leading-relaxed whitespace-pre-wrap text-[15px]">
                심해 10,900미터 열수구 근처에서 최초 채집된 0등급 샘플. 
                외부의 물리적 타격이나 극한의 온도 변화, 심지어 절단 시에도 세포가 즉각적으로 재구성되는 특이성을 확인했습니다. 
                
                이 생물체의 텔로미어 수복 매커니즘을 적출하여 인체 조직에 성공적으로 융합하는 것이 본 프로젝트의 최종 목표이며, 
                현재 1상 침투 실험이 진행 중입니다.
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Section 3: Participants */}
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 variants={itemVariants} className="text-2xl font-light tracking-widest border-b border-white/10 pb-6 mb-12 uppercase text-white/90">
            Key Personnel <span className="text-brand-accent-light opacity-50 ml-2 text-sm font-mono">// 인가자 명단</span>
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {characters.map((person) => (
              <motion.div 
                key={person.id}
                variants={itemVariants}
                onClick={() => onSelectCharacter(person)}
                className="group cursor-pointer bg-brand-charcoal/50 border border-white/5 p-6 flex flex-col sm:flex-row gap-6 hover:border-brand-accent-light/50 hover:bg-white/5 transition-all duration-300 relative overflow-hidden"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 bg-brand-black border border-white/10 flex items-center justify-center text-[10px] text-gray-600 font-mono tracking-widest text-center self-start overflow-hidden">
                  {person.image ? (
                    <img src={person.image} alt={person.name} className="w-full h-full object-cover object-[center_20%]" />
                  ) : (
                    <span>[ PROFILE ]</span>
                  )}
                </div>
                <div className="flex flex-col justify-center flex-1">
                  <div className="flex flex-col mb-1 items-start space-y-2">
                    <div className="text-brand-accent-light text-[10px] font-mono uppercase tracking-widest leading-none">{person.role}</div>
                  </div>
                  <h3 className="text-lg sm:text-xl text-white font-medium group-hover:text-brand-accent-light transition-colors mb-1">{person.name}</h3>
                  <div className={`inline-flex px-2 py-0.5 rounded-sm border text-[9px] font-mono tracking-widest self-start mb-3 ${getSecurityLevelBadge(person.securityLevel)}`}>
                    SEC LEVEL {person.securityLevel}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light line-clamp-3">{person.bio}</p>
                </div>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300 text-brand-accent-light hidden sm:block">
                  <ChevronRight size={20} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Section 4: Facility - Tartarus */}
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="pb-24"
        >
          <motion.h2 variants={itemVariants} className="text-2xl font-light tracking-widest border-b border-white/10 pb-6 mb-12 uppercase text-white/90">
            Facility Architecture <span className="text-brand-accent-light opacity-50 ml-2 text-sm font-mono">// TARTARUS</span>
          </motion.h2>
          
          <motion.div variants={itemVariants} className="space-y-4">
            {tiers.map((tier, idx) => {
              const isClassified = tier.tier === "Tier 5";
              return (
              <div key={idx} className={`border ${isClassified ? 'border-red-900/50 bg-red-950/20' : 'border-white/10 bg-brand-charcoal'} overflow-hidden group`}>
                <button 
                  onClick={() => !isClassified && toggleAccordion(idx)}
                  className={`w-full text-left px-6 py-6 sm:px-8 flex justify-between items-center ${isClassified ? 'cursor-not-allowed' : 'hover:bg-brand-accent-light/5'} transition-colors focus:outline-none`}
                >
                  <div className={`flex flex-col sm:flex-row sm:items-center sm:space-x-8 space-y-2 sm:space-y-0 ${isClassified ? 'opacity-80' : ''}`}>
                    <span className={`${isClassified ? 'text-red-500' : 'text-brand-accent-light'} font-mono text-[10px] sm:text-sm tracking-widest`}>{tier.tier}</span>
                    <span className={`${isClassified ? 'text-red-400' : 'text-gray-200'} text-base sm:text-lg font-light tracking-wide`}>{isClassified ? 'CLASSIFIED // BLACK ZONE' : tier.name}</span>
                  </div>
                  <div className={`${isClassified ? 'text-red-500/50' : 'text-gray-500 group-hover:text-white'} transition-colors ml-4`}>
                    {isClassified ? (
                      <div className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse hidden sm:inline-block"></span>
                        <span className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase border border-red-500/30 bg-red-950/50 px-2 py-1 text-red-400">Restricted</span>
                      </div>
                    ) : (openAccordion === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />)}
                  </div>
                </button>
                <AnimatePresence>
                  {!isClassified && openAccordion === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <div className="px-6 sm:px-8 pb-8 pt-4 border-t border-white/5 text-sm sm:text-base text-gray-400 font-light leading-relaxed sm:ml-[90px]">
                        <ul className="space-y-3">
                          {tier.desc.split(' / ').map((item, i) => (
                            <li key={i} className="flex items-center space-x-3 text-gray-300">
                              <span className="w-1 h-1 bg-brand-accent-light opacity-50"></span>
                              <span className="tracking-wide">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )})}
          </motion.div>
        </motion.section>

      </main>
    </motion.div>
  );
}
