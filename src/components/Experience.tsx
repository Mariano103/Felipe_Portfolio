import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Software Engineer",
    company: "TOTVS",
    period: "Jan 2023 – Mar 2024",
    description:
      "Built enterprise management software using Java and Python. Collaborated with cross-functional teams and mentored junior developers on best practices.",
    tech: ["Java", "Python", "Enterprise Systems"],
  },
  {
    role: "AI Engineer",
    company: "Capgemini",
    period: "Jan 2022 – Mar 2024",
    description:
      "Developed end-to-end AI solutions and ML models. Integrated AI systems into enterprise workflows and optimized model performance for production environments.",
    tech: ["TensorFlow", "PyTorch", "AWS", "NLP"],
  },
  {
    role: "AI Engineer",
    company: "Neoway",
    period: "May 2021 – Jun 2022",
    description:
      "Deployed AI models for predictive analytics, optimized algorithms for scale, and collaborated closely with data scientists on production ML pipelines.",
    tech: ["Scikit-learn", "Python", "Predictive Analytics"],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-3">Career</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">Experience</h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-8 md:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-8 top-1 w-2 h-2 rounded-full bg-primary -translate-x-[3px] glow-primary" />

                <div className="glass rounded-xl p-6 md:p-8 hover:border-primary/30 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 gap-2">
                    <div className="flex items-center gap-3">
                      <Briefcase className="w-4 h-4 text-primary" />
                      <h3 className="font-heading text-xl font-semibold">{exp.role}</h3>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">{exp.period}</span>
                  </div>
                  <p className="text-primary font-medium text-sm mb-3">{exp.company}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
