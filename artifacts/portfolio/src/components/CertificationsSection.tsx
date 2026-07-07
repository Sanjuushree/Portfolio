import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { BadgeCheck, Brain, Wifi } from "lucide-react";

const certifications = [
  {
    icon: Brain,
    title: "Foundation of Artificial Intelligence",
    issuer: "Online Certification",
    year: "2025",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/25",
  },
  {
    icon: Wifi,
    title: "Intro to IoT & Digital Transformation",
    issuer: "Online Certification",
    year: "2025",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/25",
  },
];

export default function CertificationsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="certifications" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Certifications</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mt-2">
            Credentials
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              data-testid={`cert-card-${i}`}
              className={`p-6 rounded-2xl bg-card border ${cert.border} hover:shadow-lg transition-all group`}
            >
              <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${cert.bg} border ${cert.border} flex items-center justify-center`}>
                  <cert.icon className={`w-6 h-6 ${cert.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <BadgeCheck className={`w-4 h-4 ${cert.color} flex-shrink-0`} />
                    <span className="text-xs text-muted-foreground">Certified {cert.year}</span>
                  </div>
                  <h3 className="font-display font-semibold text-foreground text-base leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">{cert.issuer}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
