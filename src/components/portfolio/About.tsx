import portrait from "@/assets/portrait.jpg";
import Reveal from "./Reveal";

const About = () => {
  return (
    <section id="about" className="relative pt-8 pb-32 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-32">
            <div className="neon-frame relative aspect-[3/4] overflow-hidden bg-primary">
              <img
                src={portrait}
                alt="Portrait of Dhivya Shree S, Design Engineer"
                width={900}
                height={1200}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-primary to-transparent">
                <p className="font-mono text-xs uppercase tracking-widest text-primary-foreground/70">Est.</p>
                <p className="font-display text-2xl text-primary-foreground">Design Engineer</p>
              </div>
            </div>
            <div className="mt-4 border border-border bg-card p-4 rounded-sm">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                </span>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-foreground">Available for work</p>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mt-2">
                ◉ Chennai, Tamil Nadu, India
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-6">— About</p>
            <h2 className="font-display text-5xl md:text-7xl font-semibold leading-[1] tracking-tight text-balance mb-12">
              Bringing CAD models to <em className="text-accent not-italic">real-world</em> engineering solutions.
            </h2>

            <div className="space-y-6 text-lg md:text-xl text-foreground/80 leading-relaxed max-w-2xl">
              <p>
                I'm a passionate industrial designer driven by a genuine curiosity for solving complex
                electrical and mechanical design challenges. My work focuses on <strong className="text-foreground">EV electrical
                wire harness design</strong> and mechanical solid modelling, where I enjoy turning concepts
                into practical, well-engineered solutions.
              </p>
              <p className="text-base text-muted-foreground border-l-2 border-accent pl-6">
                The edge: a dual focus on EV electrical architecture and mechanical strength.
              </p>
            </div>

            <div className="mt-16 grid sm:grid-cols-3 gap-px bg-border border border-border">
              {[
                { k: "04+", v: "Harness Projects" },
                { k: "08+", v: "CAD & Academic Projects" },
                { k: "EV", v: "Specialization" },
              ].map((s) => (
                <div key={s.v} className="bg-background p-8">
                  <p className="font-display text-5xl font-semibold text-accent">{s.k}</p>
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mt-2">{s.v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
