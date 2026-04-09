import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Science — Computer Science",
    institution: "University of Bahia",
    period: "2021 – 2024",
  },
  {
    degree: "Secondary Education",
    institution: "Saint Louis School",
    period: "2018 – 2020",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-3">Background</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">Education</h2>
        </motion.div>

        <div className="space-y-6 max-w-2xl">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-6 md:p-8 hover:border-primary/30 transition-colors flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold">{edu.degree}</h3>
                <p className="text-primary text-sm font-medium mt-1">{edu.institution}</p>
                <p className="font-mono text-xs text-muted-foreground mt-2">{edu.period}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
