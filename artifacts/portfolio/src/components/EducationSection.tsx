import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, BookOpen } from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    level: "Undergraduate",
    degree: "B.Tech — Artificial Intelligence & Data Science",
    institution: "Current Institution",
    period: "2024 – 2028",
    score: "CGPA: 8.6",
    scoreColor: "text-primary",
    accent: "border-primary",
    bg: "bg-primary/5",
  },
  {
    icon: Award,
    level: "Higher Secondary",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Raj Vidya Bhavan Matriculation Higher Secondary School, Thanjaiyur",
    period: "2023 – 2024",
    score: "87%",
    scoreColor: "text-accent",
    accent: "border-accent",
    bg: "bg-accent/5",
  },
  {
    icon: BookOpen,
    level: "Secondary School",
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Raj Vidya Bhavan Matriculation Higher Secondary School, Thanjaiyur",
    period: "2021 – 2022",
    score: "92.16%",
    scoreColor: "text-chart-3",
    accent: "border-chart-3",
    bg: "bg-chart-3/5",
  },
];

export default function EducationSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" ref={ref} className="py-24 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Education</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mt-2">
            Academic Journey
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-8">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                data-testid={`education-item-${i}`}
                className="relative flex gap-6"
              >
                {/* Timeline dot */}
                <div className={`hidden md:flex flex-shrink-0 w-16 h-16 rounded-2xl border-2 ${edu.accent} ${edu.bg} items-center justify-center z-10`}>
                  <edu.icon className={`w-6 h-6 ${edu.scoreColor}`} />
                </div>

                {/* Card */}
                <div className={`flex-1 p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all group`}>
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${edu.bg} ${edu.scoreColor} border border-current/20 mb-2`}>
                        {edu.level}
                      </span>
                      <h3 className="font-display font-bold text-lg text-foreground">{edu.degree}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{edu.institution}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className={`text-2xl font-display font-bold ${edu.scoreColor}`}>{edu.score}</div>
                      <div className="text-xs text-muted-foreground mt-1">{edu.period}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
