import { motion } from 'framer-motion';

const Hero = () => {
  const roles = ['Full Stack Developer', 'React Enthusiast', 'Node.js Builder'];
  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center before:absolute before:inset-0 before:bg-black/45"></div>
      <div className="relative mx-auto flex h-screen max-w-6xl flex-col items-center justify-center px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass rounded-2xl border-2 border-white/20 p-10 shadow-soft"
        >
          <p className="text-sm font-medium uppercase tracking-wider text-emerald-200">Hello, I am</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">Vijay Khot</h1>
          <h2 className="mt-4 text-2xl font-semibold text-slate-100 md:text-4xl">
            <span className="animate-typing inline-block overflow-hidden whitespace-nowrap">{roles[0]}</span>
          </h2>
          <p className="mt-4 max-w-2xl text-slate-100/90">A nature-inspired full stack developer creating modern digital experiences with clean code and thoughtful design.</p>
          <div className="mt-6 flex justify-center gap-4">
            <a href="#projects" className="rounded-full bg-emerald-400 px-6 py-3 font-semibold text-slate-900 transition hover:bg-emerald-300">
              View Projects
            </a>
            <a href="#contact" className="rounded-full border border-emerald-200 px-6 py-3 font-semibold text-emerald-200 transition hover:bg-emerald-500/30">
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
