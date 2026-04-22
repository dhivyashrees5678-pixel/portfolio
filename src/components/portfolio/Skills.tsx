const groups = [
  {
    label: "Design Tools",
    items: ["CATIA V5", "AutoCAD Electrical", "Autodesk Fusion 360"],
  },
  {
    label: "Systems & Analysis",
    items: ["MATLAB", "LabVIEW", "Ultimaker Cura"],
  },
  {
    label: "The Edge",
    items: ["EV Electrical Architecture", "Mechanical Modelling"],
  },
];

const Skills = () => {
  const marqueeItems = [...groups.flatMap((g) => g.items), ...groups.flatMap((g) => g.items)];
  return (
    <section id="skills" className="relative py-32 bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-10" aria-hidden />

      <div className="container relative">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-4">— What I bring</p>
            <h2 className="font-display text-5xl md:text-7xl font-semibold leading-[1] tracking-tight">
              The Toolkit.
            </h2>
          </div>
          <p className="font-mono text-sm uppercase tracking-widest opacity-50 max-w-xs">
            From sketch to simulation — instruments of the craft.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-primary-foreground/10 border border-primary-foreground/10">
          {groups.map((g, i) => (
            <div key={g.label} className="bg-primary p-10 group hover:bg-[hsl(var(--steel))] transition-colors">
              <p className="font-mono text-xs uppercase tracking-widest text-accent mb-8">
                0{i + 1} / {g.label}
              </p>
              <ul className="space-y-4">
                {g.items.map((item) => (
                  <li key={item} className="font-display text-2xl md:text-3xl border-b border-primary-foreground/15 pb-4 group-hover:border-accent/40 transition-colors">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-24 overflow-hidden border-y border-primary-foreground/10 py-6">
        <div className="flex w-max marquee gap-12 font-display text-3xl md:text-5xl whitespace-nowrap">
          {marqueeItems.map((m, i) => (
            <span key={i} className="flex items-center gap-12 opacity-70">
              {m} <span className="text-accent">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
