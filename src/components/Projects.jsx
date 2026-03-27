import { motion } from 'framer-motion';

const projects = [
  { title: 'Forest CRM', description: 'A CRM inspired by nature for tracking environmental projects.', image: 'https://images.unsplash.com/photo-1454165205744-3b78555e5572?auto=format&fit=crop&w=800&q=80', github: '#', live: '#' },
  { title: 'Eco Shop', description: 'E-commerce platform for sustainable products.', image: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=800&q=80', github: '#', live: '#' },
  { title: 'Trail Blog', description: 'Content platform for outdoor enthusiasts.', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80', github: '#', live: '#' }
];

const Projects = () => (
  <section id="projects" className="py-24">
    <div className="container mx-auto max-w-6xl px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
        <h2 className="text-4xl font-bold text-emerald-200">Projects</h2>
        <p className="mt-2 text-slate-200">Some of my recent work combining clean design and solid architecture.</p>
      </motion.div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            whileHover={{ y: -6, scale: 1.01 }}
            className="glass rounded-2xl border border-white/10 p-4 shadow-soft"
          >
            <img src={project.image} alt={project.title} className="h-48 w-full rounded-xl object-cover" />
            <h3 className="mt-4 text-xl font-semibold text-emerald-200">{project.title}</h3>
            <p className="mt-2 text-sm text-slate-200">{project.description}</p>
            <div className="mt-3 flex gap-3">
              <a href={project.github} className="rounded-full bg-slate-800 px-3 py-1 text-sm text-emerald-250 hover:bg-emerald-500/30" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={project.live} className="rounded-full bg-slate-800 px-3 py-1 text-sm text-emerald-250 hover:bg-emerald-500/30" target="_blank" rel="noreferrer">
                Live Demo
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
