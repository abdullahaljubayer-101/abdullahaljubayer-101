import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';

const LocationCard = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const dhakaTime = new Date().toLocaleTimeString('en-US', {
        timeZone: 'Asia/Dhaka',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      setTime(dhakaTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02 }}
      className="glass-card-hover p-6 h-full flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center gap-2 text-primary mb-4">
          <MapPin className="w-4 h-4" />
          <span className="font-mono text-xs uppercase tracking-wider">Location</span>
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Based in Dhaka</h3>
        <p className="text-muted-foreground text-sm">Bangladesh 🇧🇩</p>
      </div>
      
      <div className="mt-6 pt-4 border-t border-border">
        <p className="font-mono text-sm text-muted-foreground">Local Time</p>
        <p className="text-2xl font-bold text-foreground font-mono">{time}</p>
      </div>

      {/* Decorative map-like dots */}
      <div className="absolute bottom-4 right-4 opacity-20">
        <div className="grid grid-cols-4 gap-1">
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className={`w-1 h-1 rounded-full ${
                [5, 6, 9, 10].includes(i) ? 'bg-primary' : 'bg-muted-foreground'
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default LocationCard;
