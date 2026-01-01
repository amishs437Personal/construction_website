import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'sonner';
import { Hammer, Users, Shield, Clock } from 'lucide-react';
import ContractorCard from '@/components/ContractorCard';
import SwipeActions from '@/components/SwipeActions';
import EmptyState from '@/components/EmptyState';
import { contractors as initialContractors, Contractor } from '@/data/contractors';

const features = [
  {
    icon: Users,
    title: 'Verified Professionals',
    description: 'All contractors are background-checked and verified for your peace of mind.',
  },
  {
    icon: Shield,
    title: 'Insured & Licensed',
    description: 'Work with contractors who carry proper insurance and licensing.',
  },
  {
    icon: Clock,
    title: 'Quick Matching',
    description: 'Find the right contractor in minutes, not weeks of searching.',
  },
];

const ServicesSection = () => {
  const [contractors, setContractors] = useState<Contractor[]>(initialContractors);
  const [matched, setMatched] = useState<Contractor[]>([]);
  const [history, setHistory] = useState<{ contractor: Contractor; action: 'left' | 'right' }[]>([]);

  const currentContractor = contractors[contractors.length - 1];

  const handleSwipe = useCallback((direction: 'left' | 'right') => {
    if (!currentContractor) return;

    setHistory((prev) => [...prev, { contractor: currentContractor, action: direction }]);

    if (direction === 'right') {
      setMatched((prev) => [...prev, currentContractor]);
      toast.success(`Added ${currentContractor.name} to contacts!`, {
        description: `${currentContractor.specialty} • ${currentContractor.company}`,
      });
    }

    setContractors((prev) => prev.slice(0, -1));
  }, [currentContractor]);

  const handleUndo = useCallback(() => {
    if (history.length === 0) return;

    const lastAction = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setContractors((prev) => [...prev, lastAction.contractor]);

    if (lastAction.action === 'right') {
      setMatched((prev) => prev.filter((c) => c.id !== lastAction.contractor.id));
    }

    toast.info('Undid last action');
  }, [history]);

  const handleReset = useCallback(() => {
    setContractors(initialContractors);
    setMatched([]);
    setHistory([]);
    toast.success('Reset complete!');
  }, []);

  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Hammer className="w-4 h-4" />
            Our Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Discover Top Contractors
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse through our curated selection of verified construction professionals. Swipe right to save, left to skip.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Swipe Interface */}
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 lg:max-w-md"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Swipe to Find Your Match
            </h3>
            <p className="text-muted-foreground mb-6">
              Our innovative swipe interface makes finding the right contractor fun and efficient. View portfolios, check ratings, and save your favorites instantly.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-success font-bold">→</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">Swipe Right</p>
                  <p className="text-sm text-muted-foreground">Save contractor to your contacts list</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-destructive/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-destructive font-bold">←</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">Swipe Left</p>
                  <p className="text-sm text-muted-foreground">Skip and move to the next contractor</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 mt-8 p-4 rounded-xl bg-muted/50">
              <div>
                <span className="text-muted-foreground text-sm">Remaining</span>
                <p className="text-2xl font-bold text-foreground">{contractors.length}</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <span className="text-muted-foreground text-sm">Saved</span>
                <p className="text-2xl font-bold text-primary">{matched.length}</p>
              </div>
            </div>
          </motion.div>

          {/* Card Stack */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full max-w-md"
          >
            <div className="relative h-[620px]">
              <AnimatePresence>
                {contractors.length > 0 ? (
                  contractors.slice(-2).map((contractor, index) => (
                    <ContractorCard
                      key={contractor.id}
                      contractor={contractor}
                      onSwipe={handleSwipe}
                      isTop={index === contractors.slice(-2).length - 1}
                    />
                  ))
                ) : (
                  <EmptyState onReset={handleReset} matchedCount={matched.length} />
                )}
              </AnimatePresence>
            </div>

            {contractors.length > 0 && (
              <SwipeActions
                onSwipeLeft={() => handleSwipe('left')}
                onSwipeRight={() => handleSwipe('right')}
                onUndo={handleUndo}
                canUndo={history.length > 0}
              />
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
