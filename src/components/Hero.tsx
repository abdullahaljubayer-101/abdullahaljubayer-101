import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

const Hero = () => {
  const roles = ['Full Stack Engineer', 'MERN Stack Developer', 'Next.js Expert', 'React Native Developer'];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentRole.length) {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(displayedText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex, roles]);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative px-6 pt-24">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/3 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto w-full z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="order-2 lg:order-1"
          >
            {/* Pre-heading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="section-heading mb-6"
            >
              Available for new projects
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6"
            >
              <span className="text-gradient">Building Scalable</span>
              <br />
              <span className="text-gradient-accent">Digital Experiences</span>
            </motion.h1>

            {/* Typewriter Text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="h-8 mb-6"
            >
              <p className="text-base md:text-lg font-mono text-muted-foreground">
                <span className="text-primary">&lt;</span>
                {/* {displayedText} */}
                {/* <span className="border-r-2 border-primary animate-blink ml-0.5" /> */}
                <span> MERN</span>
                <span className="text-primary">{" |"}</span>
                <span> PERN</span>
                <span className="text-primary">{" |"}</span>
                <span> Next JS</span>
                <span className="text-primary">{" |"}</span>
                <span> React Native</span>
                <span className="text-primary"> /&gt;</span>
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8 max-w-lg"
            >
              Currently based in Dhaka. I am a Full Stack Engineer and entrepreneur combining technical expertise in the MERN stack with business acumen to build user-centric web and mobile solutions.
            </motion.p>

            {/* CTA Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              onClick={scrollToContact}
              className="glow-button group"
            >
              <span className="relative z-10 flex items-center gap-2">
                Let's Talk
                <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </span>
            </motion.button>
          </motion.div>

          {/* Right Side - Photo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Red glow behind photo */}
              <div className="absolute inset-0 bg-primary/30 rounded-full blur-[60px] scale-110" />
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-[100px] scale-125" />

              {/* Photo container */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-2 border-primary/30 shadow-2xl">
                {/* Placeholder gradient for photo - replace with actual image */}
                <div className="absolute inset-0 bg-gradient-to-br from-muted to-secondary" />
                <img
                  src="/abdullah-al-jubayer.jpg"
                  alt="Abdullah Al Jubayer's picture"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />

                {/* Inner glow effect */}
                <div className="absolute inset-0 rounded-full shadow-inner pointer-events-none"
                  style={{ boxShadow: 'inset 0 0 60px rgba(220, 38, 38, 0.15)' }}
                />
              </div>

              {/* Decorative ring */}
              <div className="absolute -inset-3 rounded-full border border-primary/20 animate-pulse" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
        >
          <motion.div className="w-1 h-2 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
