import { motion } from "framer-motion";

const categories = [
  {
    title: "Languages",
    items: ["Python", "Java", "C++", "C#", "TypeScript", "JavaScript", "R", "Julia", "Swift", "Ruby", "PHP"],
  },
  {
    title: "AI / ML",
    items: ["TensorFlow", "PyTorch", "Scikit-learn", "Hugging Face", "LLMs", "NLP", "Transformers"],
  },
  {
    title: "Cloud & Infra",
    items: ["AWS", "Google Cloud", "Azure"],
  },
  {
    title: "Tools & Platforms",
    items: ["Vapi.ai", "Retell", "Blend.ai", "Make.com", "Zapier", "HubSpot", "Salesforce"],
  },
  {
    title: "Creative AI",
    items: ["Midjourney", "Stable Diffusion", "Adobe Suite"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 grid-dots opacity-30" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-3">Tech Stack</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">Skills & Tools</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-xl p-6 hover:border-primary/30 transition-colors"
            >
              <h3 className="font-heading text-lg font-semibold mb-4 text-primary">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground text-xs font-mono hover:bg-primary/20 hover:text-primary transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
