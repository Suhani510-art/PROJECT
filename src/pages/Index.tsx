import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Upload, Play, Target, Brain, TrendingUp, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Target,
    title: "Smart Skill Analysis",
    description: "AI extracts and compares your skills against job requirements instantly.",
  },
  {
    icon: Brain,
    title: "Adaptive Roadmaps",
    description: "Personalized learning paths that adapt to your experience level.",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    description: "Track your learning journey with visual progress indicators.",
  },
  {
    icon: Zap,
    title: "Curated Resources",
    description: "Hand-picked courses, docs, and videos for each skill gap.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container relative py-24 md:py-32 lg:py-40">
          <motion.div
            className="mx-auto max-w-3xl text-center space-y-8"
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp} custom={0}>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary">
                 AI-Powered Career Growth
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight"
            >
              AI-Powered{" "}
              <span className="text-primary">Personalized</span>
              <br />
              Learning Path Generator
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-lg text-muted-foreground max-w-xl mx-auto"
            >
              Upload your resume, paste a job description, and get a tailored
              roadmap to bridge your skill gaps — powered by AI.
            </motion.p>

            <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="btn-gradient gap-2 hover:scale-105 transition-transform">
                <Link to="/dashboard">
                  <Upload className="h-4 w-4" /> Upload Resume
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-20 md:py-28">
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Three simple steps to your personalized learning roadmap.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className="group rounded-xl border border-border bg-card p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-20">
        <motion.div
          className="rounded-2xl bg-primary/5 border border-primary/10 p-12 text-center space-y-6"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Ready to accelerate your career?
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Start your personalized learning journey today. It's free to get started.
          </p>
          <Button asChild size="lg" className="btn-gradient gap-2 hover:scale-105 transition-transform">
            <Link to="/dashboard">
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container text-center text-sm text-muted-foreground">
          © 2026 SkillPath AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Index;
