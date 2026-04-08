/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Experience } from './components/Experience';
import { ShoppingBag, Menu, Search } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="relative w-full min-h-screen">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-brand-amber z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-8 md:px-12 mix-blend-difference text-white">
        <div className="flex items-center gap-8">
          <Menu className="w-4 h-4 cursor-pointer hover:text-brand-amber transition-colors" />
          <Search className="w-4 h-4 cursor-pointer hover:text-brand-amber transition-colors hidden md:block" />
        </div>
        
        <div className="absolute left-1/2 -translate-x-1/2">
          <span className="font-serif text-xl tracking-[0.2em] font-bold">ANIA</span>
        </div>
        
        <div className="flex items-center gap-8">
          <span className="text-[10px] uppercase tracking-[0.2em] cursor-pointer hover:text-brand-amber transition-colors hidden md:block">Archive</span>
          <div className="relative cursor-pointer group">
            <ShoppingBag className="w-4 h-4 group-hover:text-brand-amber transition-colors" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-brand-amber rounded-full text-[6px] flex items-center justify-center text-white">0</span>
          </div>
        </div>
      </nav>

      {/* 3D Experience */}
      <Experience />
      
      <style>{`
        ::-webkit-scrollbar {
          width: 0px;
        }
        body {
          overscroll-behavior: none;
        }
      `}</style>
    </main>
  );
}
