import { motion } from 'framer-motion';
import { X, MessageCircle, Heart, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SwipeActionsProps {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onUndo: () => void;
  canUndo: boolean;
}

const SwipeActions = ({ onSwipeLeft, onSwipeRight, onUndo, canUndo }: SwipeActionsProps) => {
  return (
    <div className="flex items-center justify-center gap-4 py-6">
      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
        <Button
          variant="outline"
          size="icon"
          className="h-12 w-12 rounded-full border-2 border-muted-foreground/30 hover:border-muted-foreground hover:bg-muted"
          onClick={onUndo}
          disabled={!canUndo}
        >
          <RotateCcw className="h-5 w-5 text-muted-foreground" />
        </Button>
      </motion.div>
      
      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
        <Button
          variant="outline"
          size="icon"
          className="h-16 w-16 rounded-full border-2 border-destructive hover:bg-destructive hover:text-destructive-foreground"
          onClick={onSwipeLeft}
        >
          <X className="h-8 w-8 text-destructive group-hover:text-destructive-foreground" />
        </Button>
      </motion.div>
      
      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
        <Button
          variant="outline"
          size="icon"
          className="h-16 w-16 rounded-full border-2 border-success hover:bg-success hover:text-success-foreground"
          onClick={onSwipeRight}
        >
          <Heart className="h-8 w-8 text-success" />
        </Button>
      </motion.div>
      
      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
        <Button
          variant="outline"
          size="icon"
          className="h-12 w-12 rounded-full border-2 border-accent hover:border-accent hover:bg-accent hover:text-accent-foreground"
        >
          <MessageCircle className="h-5 w-5 text-accent" />
        </Button>
      </motion.div>
    </div>
  );
};

export default SwipeActions;
