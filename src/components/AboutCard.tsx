import { motion } from 'framer-motion';
import { Code2, Zap } from 'lucide-react';

const AboutCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.01 }}
      className="glass-card-hover p-8 h-full"
    >
      <div className="flex items-center gap-2 text-primary mb-6">
        <Code2 className="w-4 h-4" />
        <span className="font-mono text-xs uppercase tracking-wider">About</span>
      </div>

      <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6 leading-tight">
        Crafting code that <span className="text-gradient-accent">scales</span> and{' '}
        <span className="text-gradient-accent">performs</span>
      </h3>

      <p className="text-muted-foreground leading-relaxed mb-6">
        I'm a Full Stack Engineer with 5+ years of experience building production-ready 
        applications. I specialize in the JavaScript ecosystem, from React frontends to 
        Node.js backends, with a passion for clean architecture and developer experience.
      </p>

      <div className="flex flex-wrap gap-2">
        {['Problem Solver', 'Clean Code Advocate', 'Performance Obsessed'].map((trait) => (
          <span key={trait} className="tech-badge flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-primary" />
            {trait}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default AboutCard;
