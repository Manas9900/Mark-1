'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, TrendingUp, Target, BarChart3, PieChart } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { InfluencerStrategyTab } from './strategy-tabs/InfluencerStrategyTab';
import { TestDriveCampaignTab } from './strategy-tabs/TestDriveCampaignTab';
import { RangeConfidenceTab } from './strategy-tabs/RangeConfidenceTab';
import { DigitalDealershipTab } from './strategy-tabs/DigitalDealershipTab';
import { OwnershipModelTab } from './strategy-tabs/OwnershipModelTab';

interface StrategyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StrategyModal({ isOpen, onClose }: StrategyModalProps) {
  const [activeTab, setActiveTab] = useState('influencer');

  // Executive summary KPIs
  const kpis = [
    { label: 'Campaign Reach', value: '40M+', icon: Users },
    { label: 'Test Drives', value: '50K', icon: TrendingUp },
    { label: 'Units Sold', value: '4-5K', icon: BarChart3 },
    { label: 'Revenue', value: '$120M+', icon: PieChart },
    { label: 'Market Share', value: '5-8%', icon: Target },
    { label: 'Range Proven', value: '620 km', icon: TrendingUp },
  ];

  const handleClose = () => {
    onClose();
  };

  // Handle ESC key
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onKeyDown={handleKeyDown}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-h-[90vh] bg-background border border-border rounded-xl shadow-2xl flex flex-col z-50 overflow-hidden"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between p-6 border-b border-border bg-card/50 backdrop-blur">
              <h2 className="text-2xl font-bold gradient-text">FALCON EV — FULL LAUNCH STRATEGY</h2>
              <button
                onClick={handleClose}
                className="p-2 hover:bg-muted rounded-lg transition-colors hover:ring-2 hover:ring-primary"
              >
                <X className="w-6 h-6 text-foreground" />
              </button>
            </div>

            {/* Executive Summary KPI Bar - Sticky */}
            <div className="sticky top-0 px-6 py-4 bg-background border-b border-border overflow-x-auto z-40">
              <div className="flex gap-3 min-w-max">
                {kpis.map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div
                      key={kpi.label}
                      className="glassmorphic-glow px-3 py-2 flex items-center gap-2 whitespace-nowrap flex-shrink-0"
                    >
                      <Icon className="w-4 h-4 text-secondary flex-shrink-0" />
                      <div className="min-w-fit">
                        <p className="text-xs text-muted-foreground leading-tight">{kpi.label}</p>
                        <p className="text-sm font-bold gradient-text leading-tight">{kpi.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tabs and Content */}
            <div className="flex-1 overflow-y-auto">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full h-full">
                <TabsList className="w-full justify-start rounded-none border-b border-border bg-background p-0 h-auto">
                  <TabsTrigger
                    value="influencer"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary px-6 py-4 text-sm font-semibold"
                  >
                    Influencer Strategy
                  </TabsTrigger>
                  <TabsTrigger
                    value="testdrive"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary px-6 py-4 text-sm font-semibold"
                  >
                    Test-Drive Campaign
                  </TabsTrigger>
                  <TabsTrigger
                    value="range"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary px-6 py-4 text-sm font-semibold"
                  >
                    Range Confidence
                  </TabsTrigger>
                  <TabsTrigger
                    value="digital"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary px-6 py-4 text-sm font-semibold"
                  >
                    Digital → Dealership
                  </TabsTrigger>
                  <TabsTrigger
                    value="ownership"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary px-6 py-4 text-sm font-semibold"
                  >
                    Ownership Model
                  </TabsTrigger>
                </TabsList>

                <div className="p-6 space-y-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <TabsContent value="influencer" className="mt-0">
                        <InfluencerStrategyTab />
                      </TabsContent>
                      <TabsContent value="testdrive" className="mt-0">
                        <TestDriveCampaignTab />
                      </TabsContent>
                      <TabsContent value="range" className="mt-0">
                        <RangeConfidenceTab />
                      </TabsContent>
                      <TabsContent value="digital" className="mt-0">
                        <DigitalDealershipTab />
                      </TabsContent>
                      <TabsContent value="ownership" className="mt-0">
                        <OwnershipModelTab />
                      </TabsContent>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </Tabs>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-border text-center space-y-2 bg-card/50 backdrop-blur">
              <p className="text-sm text-secondary font-semibold">Mark-1: Ready to Conquer</p>
              <p className="text-xs text-muted-foreground">Made by Team Strategix</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
