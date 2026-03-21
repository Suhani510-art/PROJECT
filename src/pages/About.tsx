import { motion } from "framer-motion";
import { AlertTriangle, Lightbulb, Upload, Brain, BarChart3 } from "lucide-react";

const steps = [
  { icon: Upload, title: "Upload Resume", desc: "Drop your resume and paste the target job description." },
  { icon: Brain, title: "AI Analysis", desc: "Our AI extracts skills and identifies gaps in seconds." },
  { icon: BarChart3, title: "Get Roadmap", desc: "Receive a step-by-step learning path with curated resources." },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <div className="container py-20 space-y-24">
        {/* Problem */}
        <motion.section
          className="max-w-2xl mx-auto text-center space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex rounded-lg bg-destructive/10 p-3 text-destructive">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">The Problem</h1>
          <p className="text-muted-foreground leading-relaxed">
            Career transitions are overwhelming. Job seekers waste countless hours trying to figure out
            which skills to learn, where to learn them, and in what order. Generic advice doesn't work
            when every career path is unique.
          </p>
        </motion.section>

        {/* Solution */}
        <motion.section
          className="max-w-2xl mx-auto text-center space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex rounded-lg bg-primary/10 p-3 text-primary">
            <Lightbulb className="h-5 w-5" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Solution</h2>
          <p className="text-muted-foreground leading-relaxed">
            SkillPath AI analyzes your resume against your target role and generates a
            <span className="text-primary font-medium"> personalized</span> learning roadmap — complete
            with skill gap analysis, prioritized learning paths, and curated resources.
          </p>
        </motion.section>

        {/* How it works */}
        <section className="space-y-12">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-foreground text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            How It Works
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                className="rounded-xl border border-border bg-card p-8 text-center space-y-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.4 }}
              >
                <div className="inline-flex rounded-lg bg-primary/10 p-3 text-primary">
                  <step.icon className="h-6 w-6" />
                </div>
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold">
                  {i + 1}
                </div>
                <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
