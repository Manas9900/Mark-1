'use client';

import { useState } from 'react';
import { useCountUp } from '@/hooks/useCountUp';
import { Zap } from 'lucide-react';
import { StrategyModal } from './StrategyModal';

export function HeroHeader() {
  const marketValue = useCountUp(2500000, 2000);
  const [isStrategyOpen, setIsStrategyOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-background grid-pattern flex items-center justify-center px-4 py-20">
      {/* Animated gradient top bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent animate-pulse z-50" />

      <div className="max-w-6xl mx-auto text-center space-y-8 fade-in">
        <div className="space-y-2 mb-6">
          <p className="text-secondary font-bold text-3xl md:text-4xl tracking-widest">MARK-1</p>
          <p className="text-secondary font-bold text-lg tracking-widest">TEAM PRESENTING</p>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-balance leading-tight">
            Project <span className="gradient-text">Falcon EV</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Redefining Premium Electric Mobility with Innovation, Performance, and Accessibility
          </p>
          <p className="text-lg md:text-xl text-secondary font-semibold mt-4">Mark-1: Ready to Conquer</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="glassmorphic-glow p-8 space-y-2">
            <div className="flex items-center justify-center mb-3">
              <Zap className="w-6 h-6 text-secondary" />
            </div>
            <p className="text-sm text-muted-foreground">Total Market Opportunity</p>
            <p className="text-4xl font-bold text-primary">
              ${(marketValue / 1000000).toFixed(1)}B
            </p>
          </div>

          <div className="glassmorphic-glow p-8 space-y-2">
            <div className="flex items-center justify-center mb-3">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <p className="text-sm text-muted-foreground">Target Price Point</p>
            <p className="text-4xl font-bold text-secondary">$49,900</p>
          </div>

          <div className="glassmorphic-glow p-8 space-y-2">
            <div className="flex items-center justify-center mb-3">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground">Range Capacity</p>
            <p className="text-4xl font-bold text-accent">620 km</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => setIsStrategyOpen(true)}
            className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity transform hover:scale-105 shadow-lg"
          >
            View Full Strategy
          </button>
        </div>
      </div>

      {/* Strategy Modal */}
      <StrategyModal isOpen={isStrategyOpen} onClose={() => setIsStrategyOpen(false)} />
    </div>
  );
}
