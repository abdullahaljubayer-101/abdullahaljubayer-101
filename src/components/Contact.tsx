import { motion } from 'framer-motion';
import { Copy, Github, Linkedin, Twitter, Check } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const email = 'imjubayer08@gmail.com';

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    toast({
      title: 'Email copied!',
      description: 'The email address has been copied to your clipboard.',
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'X (Twitter)' },
  ];

  return (
    <section className="py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-heading mb-6">Get in Touch</p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8 leading-tight">
            Let's Build Something
            <br />
            <span className="text-gradient-accent">Together</span>
          </h2>

          <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
            I'm currently open to new opportunities and interesting projects.
            Whether you have a question or just want to say hi, my inbox is always open.
          </p>

          {/* Email Copy Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={copyEmail}
            className="group glass-card-hover px-8 py-4 inline-flex items-center gap-3 mb-12"
          >
            <span className="font-mono text-foreground">{email}</span>
            <div className="p-2 rounded-lg bg-secondary group-hover:bg-primary/20 transition-colors">
              {copied ? (
                <Check className="w-4 h-4 text-primary" />
              ) : (
                <Copy className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              )}
            </div>
          </motion.button>

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="icon-button"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
