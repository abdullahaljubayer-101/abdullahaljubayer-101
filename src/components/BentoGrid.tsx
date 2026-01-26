import { motion } from 'framer-motion';
import LocationCard from './LocationCard';
import AboutCard from './AboutCard';
import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'SaaS Dashboard',
    description: 'A comprehensive analytics dashboard with real-time data visualization, role-based access control, and team collaboration features.',
    technologies: ['Next.js', 'Tailwind', 'Prisma', 'PostgreSQL'],
    image: '📊',
    featured: true,
  },
  {
    title: 'E-commerce Platform',
    description: 'Full-featured marketplace with payment processing, inventory management, and multi-vendor support.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
    image: '🛒',
  },
  {
    title: 'Cross-Platform Mobile App',
    description: 'Native mobile experience for iOS and Android with offline support and push notifications.',
    technologies: ['React Native', 'TypeScript', 'Redux'],
    image: '📱',
  },
];

const BentoGrid = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="section-heading">Featured Work</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Things I've Built
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">

          {/* Row 1: About (2 cols) + Location (1 col) */}
          <div className="md:col-span-2">
            <AboutCard />
          </div>
          <div className="md:col-span-1">
            <LocationCard />
          </div>

          {/* Row 2: Projects */}
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              image={project.image}
              featured={project.featured}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
