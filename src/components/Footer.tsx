import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-8 px-6 border-t border-border"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-sm text-muted-foreground">
          © {currentYear} — Designed & Develop by <Link to="/" className='text-primary underline'>Abdullah Al Jubayer</Link>
        </p>
        <p className="font-mono text-xs text-muted-foreground/60">
          Made with React JS + Tailwind CSS + Shadcn UI + Framer Motion
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;
