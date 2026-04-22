import { Award, Trophy } from "lucide-react";
import Reveal from "./Reveal";

type Achievement = {
  icon: "award" | "trophy";
  year: string;
  title: string;
  desc: string;
};

const items: Achievement[] = [
  {
    icon: "award",
    year: "2026",
    title: "Best Paper Award · ICONIC'26 International Conference",
    desc: "For presenting the research paper \"Digital Twin-Based Predictive Maintenance Framework for Grid-Connected Power Transformers Using Hybrid Deep Learning.\"",
  },
  {
    icon: "trophy",
    year: "2025",
    title: "Smart India Hackathon 2025 — Grand Finalist (Hardware)",
    desc: "PS 25058 — Detection and prevention of tampering in weigh scales, fuel dispensers and energy meters. Powered by the Ministry of Consumer Affairs, Food and Public Distribution (MoCA, F&PD). Held at Amaljyothi College of Engineering, Kanjirappally, Kottayam, Kerala.",
  },
  {
    icon: "trophy",
    year: "2024",
    title: "Smart India Hackathon 2024 — Grand Finalist (Software)",
    desc: "PS 1603 — Design of an autonomous water surface cleaning robot, modelled in Autodesk Fusion 360. Held at Vidyavardhaka College of Engineering, Mysore.",
  },
  {
    icon: "award",
    year: "2024",
    title: "Best Project Award · 7th IEEE International Conference",
    desc: "For developing an on-the-go turbine system that converts wind energy into electricity — showcasing innovation in renewable energy harvesting and real-time power generation.",
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-32 bg-secondary/30">
      <div className="container">
        <Reveal>
          <div className="mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-4">— Achievements</p>
            <h2 className="font-display text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight max-w-3xl text-balance">
              Recognised for <em className="text-accent not-italic">research</em> & innovation.
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-px bg-border border border-border">
          {items.map((a, i) => {
            const Icon = a.icon === "award" ? Award : Trophy;
            return (
              <Reveal key={a.title} delay={i * 0.06}>
                <article className="h-full bg-background p-8 md:p-10 group hover:bg-secondary/40 transition-colors">
                  <div className="flex items-start justify-between mb-6">
                    <Icon className="h-8 w-8 text-accent" strokeWidth={1.5} />
                    <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{a.year}</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-semibold leading-tight mb-4 group-hover:text-accent transition-colors">
                    {a.title}
                  </h3>
                  <p className="text-foreground/75 leading-relaxed">{a.desc}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
