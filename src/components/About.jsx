import { motion } from 'framer-motion';
import me from '../../src/me.jpeg';

const About = () => (
  <section id="about" className="py-24">
    <div className="container mx-auto max-w-6xl px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="grid gap-10 md:grid-cols-2"
      >
        <div className="glass rounded-2xl border-2 border-white/15 p-6 shadow-soft">
          <img
            src={me}
            alt="About profile"
            className="h-72 w-full rounded-xl object-cover"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-emerald-200">About Me</h2>
          <p className="mt-4 text-sm text-slate-200 md:text-base">
            I'm a passionate full stack developer with experience building responsive web apps using React, Node.js, and MongoDB. I enjoy designing nature-inspired UI and writing clean, maintainable code.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="glass rounded-xl p-4">
              <h3 className="font-semibold text-emerald-200">Experience</h3>
              <p className="text-sm text-slate-200">3+ years building web applications</p>
            </div>
            <div className="glass rounded-xl p-4">
              <h3 className="font-semibold text-emerald-200">Education</h3>
              <p className="text-sm text-slate-200">BSc in Computer Science</p>
            </div>
            <div className="glass rounded-xl p-4">
              <h3 className="font-semibold text-emerald-200">Focus</h3>
              <p className="text-sm text-slate-200">Full Stack Development & UI/UX</p>
            </div>
            <div className="glass rounded-xl p-4">
              <h3 className="font-semibold text-emerald-200">Location</h3>
              <p className="text-sm text-slate-200">Remote / Worldwide</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default About;
