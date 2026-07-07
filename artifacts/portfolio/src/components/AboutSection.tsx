import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Lightbulb, Rocket } from "lucide-react";

const highlights = [
  { icon: Target, label: "Problem Solver", desc: "Strong analytical thinking and creative approach to challenges" },
  { icon: Lightbulb, label: "Quick Learner", desc: "Passionate about new technologies and continuous growth" },
  { icon: Rocket, label: "Future-Ready", desc: "Building skills for the AI-driven world of tomorrow" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">About Me</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mt-2">
            Who I Am
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="relative">
              <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-accent rounded-full" />
              <p className="text-foreground/80 text-lg leading-relaxed pl-6" data-testid="about-profile">
                Motivated and detail-oriented AI &amp; Data Science student with a strong foundation in programming and problem solving. Eager to secure an internship or entry-level position where I can apply technical skills, contribute to innovative projects, and continue learning in a dynamic professional environment.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-card border border-border" data-testid="about-stat-degree">
                <div className="text-3xl font-display font-bold text-primary">8.6</div>
                <div className="text-sm text-muted-foreground mt-1">Current CGPA</div>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border" data-testid="about-stat-certs">
                <div className="text-3xl font-display font-bold text-accent">2025</div>
                <div className="text-sm text-muted-foreground mt-1">Certifications</div>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border" data-testid="about-stat-languages">
                <div className="text-3xl font-display font-bold text-primary">3+</div>
                <div className="text-sm text-muted-foreground mt-1">Programming Languages</div>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border" data-testid="about-stat-langs">
                <div className="text-3xl font-display font-bold text-accent">2</div>
                <div className="text-sm text-muted-foreground mt-1">Spoken Languages</div>
              </div>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border hover:border-primary/40 transition-all group"
                data-testid={`about-highlight-${i}`}
              >
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground font-display">{item.label}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
