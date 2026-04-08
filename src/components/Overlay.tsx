import { motion } from 'motion/react';

const Section = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  return (
    <section className={`h-screen w-screen flex flex-col justify-center p-10 md:p-24 ${className}`}>
      <div className="max-w-4xl w-full">
        {children}
      </div>
    </section>
  );
};

const SectionTag = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-4 mb-6">
    <div className="w-8 h-[1px] bg-brand-amber" />
    <span className="text-[10px] uppercase tracking-[0.3em] text-brand-amber font-semibold">
      {children}
    </span>
  </div>
);

export function Overlay() {
  return (
    <div className="w-screen pointer-events-none">
      {/* HERO SECTION */}
      <Section className="items-start">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto"
        >
          <h1 className="text-[clamp(60px,12vw,180px)] font-serif leading-[0.85] tracking-tighter mb-8 uppercase">
            <span className="block">Ania</span>
            <span className="block italic font-normal text-brand-amber">Candles</span>
          </h1>
          <div className="flex flex-col md:flex-row gap-12 items-start md:items-center">
            <p className="text-sm md:text-base text-brand-charcoal/60 max-w-xs font-sans font-light leading-relaxed">
              Artisanal wax, hand-poured with intention. Experience the warmth of slow-burning elegance in every breath.
            </p>
            <div className="flex gap-4">
              <button className="px-10 py-4 bg-brand-charcoal text-white rounded-full text-[10px] uppercase tracking-[0.2em] hover:bg-brand-amber transition-all duration-500 shadow-xl shadow-brand-charcoal/10">
                Shop Collection
              </button>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* SCENT SECTION */}
      <Section className="items-end text-right">
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto"
        >
          <SectionTag>The Collection</SectionTag>
          <h2 className="text-6xl md:text-8xl mb-8 leading-none uppercase">
            Scent of <br /> <span className="italic text-brand-amber">Serenity</span>
          </h2>
          <p className="text-sm text-brand-charcoal/60 max-w-sm ml-auto font-light leading-relaxed mb-12">
            Each candle is infused with pure essential oils, designed to transform your space into a sanctuary of peace.
          </p>
          
          <div className="grid grid-cols-2 gap-x-12 gap-y-8 text-left max-w-md ml-auto border-t border-brand-charcoal/10 pt-12">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-brand-charcoal/40 block mb-2">Wax Type</span>
              <span className="text-lg font-serif italic">100% Organic Soy</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-brand-charcoal/40 block mb-2">Burn Time</span>
              <span className="text-lg font-serif italic">60+ Hours</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-brand-charcoal/40 block mb-2">Wick</span>
              <span className="text-lg font-serif italic">Lead-Free Cotton</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-brand-charcoal/40 block mb-2">Fragrance</span>
              <span className="text-lg font-serif italic">Phthalate-Free</span>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* SUSTAINABILITY SECTION */}
      <Section className="items-start">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto"
        >
          <SectionTag>Sustainability</SectionTag>
          <h2 className="text-6xl md:text-8xl mb-10 leading-none uppercase">
            Kind to <br /> <span className="italic text-brand-amber">Earth</span>
          </h2>
          <p className="text-sm text-brand-charcoal/60 max-w-md font-light leading-relaxed mb-12">
            Our commitment to the planet is as strong as our commitment to quality. We use recycled glass, biodegradable wax, and plastic-free packaging.
          </p>
          <div className="flex gap-12 border-l border-brand-amber/30 pl-8 py-4">
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-serif italic">98%</span>
              <span className="text-[9px] uppercase tracking-widest text-brand-charcoal/40">Recyclable</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-serif italic">0%</span>
              <span className="text-[9px] uppercase tracking-widest text-brand-charcoal/40">Paraffin</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-serif italic">100%</span>
              <span className="text-[9px] uppercase tracking-widest text-brand-charcoal/40">Vegan</span>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* BATCH SECTION */}
      <Section className="items-end text-right">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto"
        >
          <SectionTag>Our Process</SectionTag>
          <h2 className="text-6xl md:text-8xl mb-10 leading-none uppercase">
            Small <br /> <span className="italic text-brand-amber">Batches</span>
          </h2>
          <p className="text-sm text-brand-charcoal/60 max-w-md ml-auto font-light leading-relaxed mb-16">
            We believe in quality over quantity. Every Ania candle is a testament to the beauty of slow craftsmanship and meticulous attention to detail.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-end">
            {['Midnight Jasmine', 'Sandalwood Mist', 'Amber Glow', 'Cedar Forest'].map((scent) => (
              <div key={scent} className="px-8 py-6 bg-brand-wax/50 border border-brand-charcoal/5 rounded-2xl backdrop-blur-sm hover:border-brand-amber/30 transition-colors cursor-pointer group">
                <span className="text-[10px] uppercase tracking-[0.2em] text-brand-charcoal/40 group-hover:text-brand-amber transition-colors">{scent}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* THE RITUAL SECTION */}
      <Section className="items-start">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto"
        >
          <SectionTag>The Ritual</SectionTag>
          <h2 className="text-6xl md:text-8xl mb-10 leading-none uppercase">
            The Art of <br /> <span className="italic text-brand-amber">Burning</span>
          </h2>
          <div className="space-y-8 max-w-md">
            <div className="flex gap-6 items-start">
              <span className="font-serif italic text-2xl text-brand-amber">01</span>
              <div>
                <h4 className="text-xs uppercase tracking-widest mb-2 font-semibold">Trim the Wick</h4>
                <p className="text-xs text-brand-charcoal/60 font-light leading-relaxed">Always trim to 1/4 inch before lighting to ensure a clean, even burn.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <span className="font-serif italic text-2xl text-brand-amber">02</span>
              <div>
                <h4 className="text-xs uppercase tracking-widest mb-2 font-semibold">Memory Burn</h4>
                <p className="text-xs text-brand-charcoal/60 font-light leading-relaxed">Allow the wax to melt to the edges on the first burn to prevent tunneling.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <span className="font-serif italic text-2xl text-brand-amber">03</span>
              <div>
                <h4 className="text-xs uppercase tracking-widest mb-2 font-semibold">Safety First</h4>
                <p className="text-xs text-brand-charcoal/60 font-light leading-relaxed">Never leave a burning candle unattended. Keep away from drafts and children.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* TESTIMONIALS SECTION */}
      <Section className="items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto max-w-2xl mx-auto"
        >
          <SectionTag>Voices</SectionTag>
          <p className="text-2xl md:text-4xl font-serif italic leading-snug mb-12 text-brand-charcoal/80">
            "The scent profile is unlike anything I've experienced. It doesn't just fill the room; it changes the mood entirely."
          </p>
          <div className="flex flex-col items-center">
            <div className="w-12 h-[1px] bg-brand-amber mb-4" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Elena R.</span>
            <span className="text-[9px] uppercase tracking-widest text-brand-charcoal/40 mt-1">Interior Designer</span>
          </div>
        </motion.div>
      </Section>
      
      {/* FOOTER SECTION */}
      <Section className="items-center text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="pointer-events-auto"
        >
          <h2 className="text-[clamp(40px,8vw,120px)] font-serif italic mb-12 opacity-10">Ania Candles</h2>
          <div className="flex flex-col items-center gap-6">
            <button className="px-12 py-5 bg-brand-charcoal text-white rounded-full text-xs uppercase tracking-[0.3em] hover:bg-brand-amber transition-all duration-500 shadow-2xl shadow-brand-charcoal/20">
              Begin Your Journey
            </button>
            <div className="flex gap-8 mt-16">
              {['Instagram', 'Pinterest', 'Journal'].map(link => (
                <a key={link} href="#" className="text-[9px] uppercase tracking-[0.3em] text-brand-charcoal/40 hover:text-brand-amber transition-colors">
                  {link}
                </a>
              ))}
            </div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-brand-charcoal/20 mt-12">
              © 2026 Crafted with Intention in London
            </p>
          </div>
        </motion.div>
      </Section>
    </div>
  );
}
