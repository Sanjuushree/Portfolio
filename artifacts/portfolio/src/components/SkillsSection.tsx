import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Cpu, Users } from "lucide-react";

const skillGroups = [
  {
    icon: Code2,
    label: "Programming Languages",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/30",
    skills: [
      { name: "Python", level: "Intermediate", pct: 65 },
      { name: "Java", level: "Learning", pct: 45 },
      { name: "C", level: "Intermediate", pct: 60 },
    ],
  },
  {
    icon: Cpu,
    label: "Areas of Interest",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/30",
    skills: [
      { name: "Software Development", level: "Exploring", pct: 55 },
      { name: "Web Development", level: "Exploring", pct: 50 },
      { name: "Artificial Intelligence", level: "Studying", pct: 60 },
    ],
  },
  {
    icon: Users,
    label: "Soft Skills",
    color: "text-chart-3",
    bg: "bg-chart-3/10",
    border: "border-chart-3/30",
    skills: [
      { name: "Problem Solving", level: "Strong", pct: 80 },
      { name: "Critical Thinking", level: "Strong", pct: 78 },
      { name: "Creativity", level: "Strong", pct: 75 },
      { name: "Management", level: "Developing", pct: 65 },
    ],
  },
];

export default function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Technical Skills</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mt-2">
            Skills &amp; Expertise
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.15 }}
              className={`p-6 rounded-2xl bg-card border ${group.border} hover:shadow-lg transition-all`}
              data-testid={`skills-group-${gi}`}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl ${group.bg} flex items-center justify-center`}>
                  <group.icon className={`w-5 h-5 ${group.color}`} />
                </div>
                <h3 className={`font-display font-semibold text-sm ${group.color}`}>{group.label}</h3>
              </div>

              {/* Skills */}
              <div className="space-y-5">
                {group.skills.map((skill, si) => (
                  <div key={skill.name} data-testid={`skill-${gi}-${si}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">{skill.name}</span>
                      <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-muted">
                        {skill.level}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.pct}%` } : {}}
                        transition={{ duration: 0.8, delay: gi * 0.15 + si * 0.1 + 0.3, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${
                          gi === 0 ? "from-primary/70 to-primary" :
                          gi === 1 ? "from-accent/70 to-accent" :
                          "from-chart-3/70 to-chart-3"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Languages spoken */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 p-6 rounded-2xl bg-card border border-border text-center"
          data-testid="skills-languages"
        >
          <p className="text-sm text-muted-foreground mb-3 uppercase tracking-widest font-semibold">Languages Spoken</p>
          <div className="flex justify-center gap-4">
            {["English", "Tamil"].map((lang) => (
              <span
                key={lang}
                className="px-5 py-2 rounded-full bg-primary/10 border border-primary/25 text-primary font-medium"
              >
                {lang}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
