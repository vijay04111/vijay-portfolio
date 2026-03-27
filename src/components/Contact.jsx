import { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus('Please fill out all fields.');
      return;
    }
    setStatus('Message sent successfully!');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-slate-900/40">
      <div className="container mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold text-emerald-200">Contact</h2>
          <p className="mt-2 text-slate-200">Let’s build something beautiful together.</p>
        </motion.div>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-6 md:grid-cols-2">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className="glass rounded-xl border border-white/20 px-4 py-3 text-slate-100 outline-none focus:border-emerald-300"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="glass rounded-xl border border-white/20 px-4 py-3 text-slate-100 outline-none focus:border-emerald-300"
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            className="md:col-span-2 glass rounded-xl border border-white/20 px-4 py-3 text-slate-100 outline-none focus:border-emerald-300"
          />
          <button type="submit" className="md:col-span-2 rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:scale-105">
            Send Message
          </button>
          {status && <p className="md:col-span-2 text-center text-sm text-emerald-200">{status}</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
