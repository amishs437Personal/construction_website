import { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { Star, MapPin, Clock, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Contractor } from '@/data/contractors';

interface ContractorCardProps {
  contractor: Contractor;
  onSwipe: (direction: 'left' | 'right') => void;
  isTop: boolean;
}

const ContractorCard = ({ contractor, onSwipe, isTop }: ContractorCardProps) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [exitDirection, setExitDirection] = useState<'left' | 'right' | null>(null);
  
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-15, 0, 15]);
  const opacity = useTransform(x, [-300, -150, 0, 150, 300], [0, 1, 1, 1, 0]);
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0]);

  const handleDragEnd = (_: any, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 150) {
      const direction = info.offset.x > 0 ? 'right' : 'left';
      setExitDirection(direction);
      onSwipe(direction);
    }
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev + 1) % contractor.portfolio.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev - 1 + contractor.portfolio.length) % contractor.portfolio.length);
  };

  const availabilityColor = {
    available: 'bg-success text-success-foreground',
    busy: 'bg-primary text-primary-foreground',
    unavailable: 'bg-muted text-muted-foreground',
  };

  return (
    <motion.div
      className="absolute w-full cursor-grab active:cursor-grabbing"
      style={{ x, rotate, opacity }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      initial={{ scale: isTop ? 1 : 0.95, y: isTop ? 0 : 20 }}
      animate={{ 
        scale: isTop ? 1 : 0.95, 
        y: isTop ? 0 : 20,
        x: exitDirection === 'left' ? -500 : exitDirection === 'right' ? 500 : 0,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <div className="relative overflow-hidden rounded-3xl bg-card shadow-[var(--shadow-elevated)] border border-border/50">
        {/* Image Section */}
        <div className="relative h-[400px] overflow-hidden">
          <img
            src={contractor.portfolio[currentImage].image}
            alt={contractor.portfolio[currentImage].title}
            className="h-full w-full object-cover"
          />
          
          {/* Image Navigation */}
          <div className="absolute top-4 left-4 right-4 flex gap-1">
            {contractor.portfolio.map((_, idx) => (
              <div
                key={idx}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  idx === currentImage ? 'bg-primary' : 'bg-card/50'
                }`}
              />
            ))}
          </div>
          
          {/* Navigation Buttons */}
          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>
          
          {/* Project Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-4 pt-16">
            <p className="text-card text-sm font-medium">{contractor.portfolio[currentImage].title}</p>
            <p className="text-card/70 text-xs">{contractor.portfolio[currentImage].description}</p>
          </div>
          
          {/* Swipe Indicators */}
          <motion.div
            className="absolute top-20 left-6 rotate-[-20deg] rounded-lg border-4 border-success px-4 py-2"
            style={{ opacity: likeOpacity }}
          >
            <span className="text-2xl font-bold text-success">CONTACT</span>
          </motion.div>
          <motion.div
            className="absolute top-20 right-6 rotate-[20deg] rounded-lg border-4 border-destructive px-4 py-2"
            style={{ opacity: nopeOpacity }}
          >
            <span className="text-2xl font-bold text-destructive">SKIP</span>
          </motion.div>
        </div>

        {/* Info Section */}
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-foreground">{contractor.name}</h2>
                {contractor.verified && (
                  <CheckCircle className="w-5 h-5 text-primary fill-primary/20" />
                )}
              </div>
              <p className="text-muted-foreground">{contractor.company}</p>
            </div>
            <Badge className={availabilityColor[contractor.availability]}>
              {contractor.availability === 'available' ? 'Available Now' : contractor.availability === 'busy' ? 'Limited' : 'Unavailable'}
            </Badge>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span className="font-semibold text-foreground">{contractor.rating}</span>
              <span className="text-muted-foreground">({contractor.reviewCount})</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{contractor.location}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{contractor.experience} yrs</span>
            </div>
          </div>

          <div>
            <Badge variant="secondary" className="mb-2">{contractor.specialty}</Badge>
            <p className="text-sm text-muted-foreground line-clamp-2">{contractor.bio}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {contractor.skills.slice(0, 4).map((skill) => (
              <Badge key={skill} variant="outline" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-border">
            <span className="text-muted-foreground text-sm">Hourly Rate</span>
            <span className="text-2xl font-bold text-foreground">${contractor.hourlyRate}<span className="text-sm font-normal text-muted-foreground">/hr</span></span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContractorCard;
