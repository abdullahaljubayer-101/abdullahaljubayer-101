import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    title: 'Senior Software Engineer',
    company: 'Tech Startup',
    period: '2023 - Present',
    description: 'Leading frontend architecture and building scalable React applications. Mentoring junior developers and establishing best practices.',
  },
  {
    title: 'Full Stack Developer',
    company: 'Digital Agency',
    period: '2021 - 2023',
    description: 'Built custom web applications for enterprise clients using MERN stack. Delivered 20+ successful projects.',
  },
  {
    title: 'Software Engineer',
    company: 'SaaS Company',
    period: '2019 - 2021',
    description: 'Developed and maintained core product features. Implemented CI/CD pipelines and improved test coverage by 60%.',
  },
];

const Timeline = () => {
  return (
    <section className="py-24 px-6 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="section-heading">Experience</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Where I've Worked
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-10"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-1.5 timeline-dot" />

                <div className="glass-card-hover p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                      <p className="text-primary font-mono text-sm flex items-center gap-2">
                        <Briefcase className="w-3 h-3" />
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-muted-foreground font-mono text-sm mt-2 md:mt-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
