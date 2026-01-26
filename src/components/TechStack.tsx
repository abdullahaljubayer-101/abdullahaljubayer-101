import { motion } from 'framer-motion';
import { ReactJSIcon, NextJSIcon, TailwindCSSIcon, ReduxIcon, NodeJSIcon, ExpressJSIcon, MongoDBIcon, PostgreSQLIcon, ExpoIcon, TypeScriptIcon, DockerIcon, GitIcon, GitHubIcon } from './Icons';

const techCategories = [
  {
    title: 'Frontend',
    technologies: [
      { name: 'React.js', icon: ReactJSIcon },
      { name: 'Next.js', icon: NextJSIcon },
      { name: 'Tailwind CSS', icon: TailwindCSSIcon },
      { name: 'Redux', icon: ReduxIcon },
    ],
  },
  {
    title: 'Backend & DB',
    technologies: [
      { name: 'Node.js', icon: NodeJSIcon },
      { name: 'Express.js', icon: ExpressJSIcon },
      { name: 'MongoDB', icon: MongoDBIcon },
      { name: 'PostgreSQL', icon: PostgreSQLIcon },
    ],
  },
  {
    title: 'Mobile',
    technologies: [
      { name: 'React Native', icon: ReactJSIcon },
      { name: 'Expo', icon: ExpoIcon },
    ],
  },
  {
    title: 'Tools',
    technologies: [
      { name: 'TypeScript', icon: TypeScriptIcon },
      { name: 'Docker', icon: DockerIcon },
      { name: 'Git', icon: GitIcon },
      { name: 'GitHub', icon: GitHubIcon },
    ],
  },
];

const TechStack = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-heading">What I Work With</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gradient">
            Technologies & Tools
          </h2>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="glass-card-hover p-6"
            >
              <h3 className="font-mono text-sm text-primary uppercase tracking-wider mb-6 pb-3 border-b border-border">
                {category.title}
              </h3>
              <ul className="space-y-4">
                {category.technologies.map((tech, techIndex) => (
                  <motion.li
                    key={tech.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: (categoryIndex * 0.1) + (techIndex * 0.05) }}
                    className="group flex items-center gap-3 cursor-default"
                  >
                    <span className="text-lg text-muted-foreground group-hover:text-primary transition-colors duration-300 grayscale group-hover:grayscale-0">
                      <tech.icon />
                    </span>
                    <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      {tech.name}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default TechStack;
