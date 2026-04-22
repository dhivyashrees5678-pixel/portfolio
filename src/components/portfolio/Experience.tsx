import Reveal from "./Reveal";

type Role = {
  role: string;
  org: string;
  period: string;
  duration?: string;
  current?: boolean;
};

const roles: Role[] = [
  {
    role: "Electric Vehicle Trainer",
    org: "NSIC, Chennai",
    period: "Present",
    current: true,
  },
  {
    role: "Engineering Intern",
    org: "TANGEDCO, Theni",
    period: "Dec 2025 – Jan 2026",
    duration: "21 days",
  },
  {
    role: "Engineering Intern",
    org: "Chennai Port Authority",
    period: "June 2025",
    duration: "15 days",
  },
  {
    role: "Electric Vehicle Intern",
    org: "NSIC",
    period: "May 2025",
    duration: "5 days",
  },
  {
    role: "Electrical and Manufacturing Intern",
    org: "Aavin Dairy Industry",
    period: "Jan 2025",
    duration: "7 days",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-32 bg-secondary/30">
      <div className="container">
        <Reveal>
          <div className="mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-4">— Experience</p>
            <h2 className="font-display text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight max-w-3xl text-balance">
              On the floor, in the field.
            </h2>
          </div>
        </Reveal>

        <ol className="relative border-l border-border ml-3">
          {roles.map((r, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <li className="pl-8 pb-12 last:pb-0 relative">
                <span
                  className={`absolute -left-[7px] top-2 h-3 w-3 rounded-full border-2 border-background ${
                    r.current ? "bg-accent animate-pulse" : "bg-foreground"
                  }`}
                />
                <div className="grid md:grid-cols-12 gap-4 items-baseline">
                  <div className="md:col-span-3">
                    <p className="font-mono text-xs uppercase tracking-widest text-accent">{r.period}</p>
                    {r.duration && (
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                        {r.duration}
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="font-display text-2xl md:text-3xl font-semibold leading-tight">{r.role}</h3>
                    <p className="text-foreground/70 mt-1">{r.org}</p>
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
