import { motion } from 'framer-motion';

const skills = [
  { name: 'HTML', level: 95 },
  { name: 'CSS', level: 90 },
  { name: 'JavaScript', level: 85 },
  { name: 'React', level: 88 },
  { name: 'Node.js', level: 80 },
  { name: 'MongoDB', level: 75 }
];

const Skills = () => (
  <section id="skills" className="py-24 bg-green-900/20">
    <div className="container mx-auto max-w-6xl px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
        <h2 className="text-4xl font-bold text-emerald-200">Skills</h2>
        <p className="mt-2 text-slate-200">My technical stack for building modern web apps.</p>
      </motion.div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass rounded-xl p-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-emerald-200">{skill.name}</h3>
              <span className="text-sm text-slate-200">{skill.level}%</span>
            </div>
            <div className="mt-3 h-3 w-full rounded-full bg-slate-700">
              <div
                className="h-3 rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
