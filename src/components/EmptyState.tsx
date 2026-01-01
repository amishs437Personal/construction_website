import { motion } from 'framer-motion';
import { HardHat, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  onReset: () => void;
  matchedCount: number;
}

const EmptyState = ({ onReset, matchedCount }: EmptyStateProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center h-[500px] text-center px-8"
    >
      <div className="p-6 rounded-full bg-muted mb-6">
        <HardHat className="h-16 w-16 text-muted-foreground" />
      </div>
      <h2 className="text-2xl font-bold text-foreground mb-2">No More Contractors</h2>
      <p className="text-muted-foreground mb-2">
        You've viewed all available contractors in your area.
      </p>
      <p className="text-primary font-semibold mb-6">
        {matchedCount} contractor{matchedCount !== 1 ? 's' : ''} added to your contacts!
      </p>
      <Button onClick={onReset} className="gap-2">
        <RefreshCw className="h-4 w-4" />
        Start Over
      </Button>
    </motion.div>
  );
};

export default EmptyState;
