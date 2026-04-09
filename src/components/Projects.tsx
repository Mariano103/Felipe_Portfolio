import { motion } from "framer-motion";
import { Cpu, BarChart3, MessageSquare, Eye } from "lucide-react";

const projects = [
  {
    icon: <MessageSquare className="w-5 h-5" />,
    title: "Enterprise LLM Chatbot",
    description:
      "Built a retrieval-augmented generation (RAG) chatbot for enterprise knowledge bases, reducing support ticket volume by 40% and improving first-response accuracy.",
    tech: ["PyTorch", "LangChain", "AWS", "FastAPI"],
    result: "40% reduction in support tickets",
  },
  {
    icon: <BarChart3 className="w-5 h-5" />,
    title: "Predictive Analytics Pipeline",
    description:
      "Designed and deployed an end-to-end ML pipeline for customer churn prediction, processing 2M+ records daily with automated retraining and monitoring.",
    tech: ["Scikit-learn", "Airflow", "GCP", "Python"],
    result: "92% prediction accuracy",
  },
  {
    icon: <Eye className="w-5 h-5" />,
    title: "AI Visibility Optimization Engine",
    description:
      "Created a framework to audit and optimize brand visibility across ChatGPT, Gemini, and Perplexity — tracking citation frequency and entity authority signals.",
    tech: ["NLP", "Transformers", "Python", "Hugging Face"],
    result: "3x increase in AI citations",
  },
  {
    icon: <Cpu className="w-5 h-5" />,
    title: "Real-Time Anomaly Detection",
    description:
      "Implemented a streaming anomaly detection system for IoT sensor data using autoencoders, cutting false positive rates by 60% over the legacy rules-based system.",
    tech: ["TensorFlow", "Kafka", "Azure", "Docker"],
    result: "60% fewer false positives",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 grid-dots opacity-30" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-3">Work</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">Projects</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-6 md:p-8 hover:border-primary/30 transition-colors group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                  {project.icon}
                </div>
                <h3 className="font-heading text-lg font-semibold">{project.title}</h3>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                {project.description}
              </p>

              <div className="flex items-center gap-2 mb-4 px-3 py-2 rounded-md bg-primary/5 border border-primary/10">
                <span className="text-primary text-xs font-mono font-medium">↑ {project.result}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-mono"
                  >
                    {t}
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

export default Projects;
