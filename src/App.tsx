import React from 'react';

export default function App() {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 sm:p-8 overflow-hidden font-sans">
      {/* Background Image with Blur */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center scale-105"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop")',
          filter: 'blur(12px) brightness(0.4)'
        }}
      />
      
      {/* Main Card */}
      <div className="relative z-10 w-full max-w-lg bg-[#1a1a1a]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 sm:p-12 text-white shadow-2xl flex flex-col items-center">
        
        {/* Header Section */}
        <h1 className="font-serif text-4xl sm:text-5xl tracking-[0.15em] mb-8 text-center font-medium uppercase">
          Malapecora
        </h1>
        
        {/* Logo */}
        <div className="w-20 h-20 bg-[#D4A373] rounded-xl flex items-center justify-center mb-10 shadow-inner relative overflow-hidden">
          {/* Subtle texture overlay */}
          <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
          
          {/* Stylized Goat Head SVG */}
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="relative z-10">
            <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/>
            <path d="M12 2v4"/>
            <path d="M8 6h8"/>
            <path d="M9 10h.01"/>
            <path d="M15 10h.01"/>
            <path d="M10 14h4"/>
          </svg>
        </div>

        {/* Language Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 w-full">
          {['Català', 'Español', 'English'].map((lang) => (
            <button 
              key={lang}
              className="px-6 py-2 rounded-full border border-white/30 text-[10px] sm:text-xs tracking-[0.2em] uppercase hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              {lang}
            </button>
          ))}
        </div>

        {/* Menu CTA */}
        <button className="w-full max-w-[280px] py-4 rounded-none border border-white text-xs sm:text-sm tracking-[0.25em] uppercase hover:bg-white hover:text-black transition-all duration-500 mb-12">
          VER EL MENÚ
        </button>

        {/* Content Section */}
        <div className="w-full flex flex-col items-center">
          <div className="w-full max-w-[80%] h-px bg-white/10 mb-10" />
          
          <h2 className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-center mb-6 text-white/90 font-medium">
            Sobre Nosaltres
          </h2>
          
          <p className="text-sm sm:text-[15px] leading-relaxed text-center text-white/70 font-light max-w-sm">
            Benvinguts a Malapecora. El nostre objectiu és oferir-vos una experiència gastronòmica autèntica, fusionant el millor producte local amb un toc creatiu i canalla. Us convidem a gaudir d'un moment inoblidable a Salou, on la passió per la cuina es respira a cada plat.
          </p>
        </div>

      </div>
    </div>
  );
}
