import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2938&auto=format&fit=crop" 
          alt="Smokehouse Interior" 
          className="w-full h-full object-cover scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-smoke-950/60 via-smoke-900/40 to-smoke-950"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-smoke-950/50 to-smoke-950"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
        <div className="mb-6 animate-fade-in-up opacity-0 [animation-delay:200ms] [animation-fill-mode:forwards]">
          <span className="inline-block py-1 px-3 border border-amber-500/30 rounded-full bg-smoke-900/50 backdrop-blur-sm text-amber-500 text-xs tracking-[0.2em] uppercase">
            Est. 2024 • Agadir Style
          </span>
        </div>
        
        <h1 className="font-display text-5xl md:text-8xl lg:text-9xl text-ember-50 font-bold tracking-tight drop-shadow-2xl animate-fade-in-up opacity-0 [animation-delay:400ms] [animation-fill-mode:forwards]">
          Elegance in <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-700">Smoke</span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg md:text-xl text-neutral-300 font-serif italic opacity-0 animate-fade-in-up [animation-delay:600ms] [animation-fill-mode:forwards]">
          "Where the rustic soul of the smokehouse meets refined gastronomy. <br/>Experience the slow burn of perfection."
        </p>

        <div className="mt-12 flex flex-col md:flex-row gap-6 opacity-0 animate-fade-in-up [animation-delay:800ms] [animation-fill-mode:forwards]">
          <a href="#reserve" className="px-8 py-4 bg-amber-700 hover:bg-amber-600 text-white font-sans text-sm tracking-widest uppercase transition-colors duration-300 shadow-[0_0_30px_-5px_rgba(245,158,11,0.3)]">
            Book a Table
          </a>
          <a href="#menu" className="px-8 py-4 border border-neutral-600 hover:border-amber-500 text-neutral-300 hover:text-amber-400 font-sans text-sm tracking-widest uppercase transition-all duration-300 backdrop-blur-sm">
            View Menu
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
        <span className="text-[10px] tracking-widest uppercase text-neutral-500">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-amber-500 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;