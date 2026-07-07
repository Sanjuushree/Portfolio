import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "sanjurajendran2007@gmail.com",
    href: "mailto:sanjurajendran2007@gmail.com",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8015125983",
    href: "tel:+918015125983",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Trichy, Tamil Nadu, India",
    href: null,
    color: "text-chart-3",
    bg: "bg-chart-3/10",
  },
];

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" ref={ref} className="py-24 px-6 bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Contact</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mt-2">
            Let's Connect
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            Open to internship opportunities, collaborations, and conversations about AI and technology.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-testid={`contact-item-${item.label.toLowerCase()}`}
            >
              {item.href ? (
                <a
                  href={item.href}
                  className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-lg transition-all group text-center"
                >
                  <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center`}>
                    <item.icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{item.label}</p>
                    <p className="text-sm font-medium text-foreground mt-1 break-all group-hover:text-primary transition-colors">
                      {item.value}
                    </p>
                  </div>
                </a>
              ) : (
                <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border text-center">
                  <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center`}>
                    <item.icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{item.label}</p>
                    <p className="text-sm font-medium text-foreground mt-1">{item.value}</p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center"
        >
          <a
            href="mailto:sanjurajendran2007@gmail.com"
            data-testid="contact-cta"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
          >
            <Send className="w-4 h-4" />
            Send Me a Message
          </a>
        </motion.div>
      </div>
    </section>
  );
}
