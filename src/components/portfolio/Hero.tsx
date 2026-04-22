import heroImg from "@/assets/hero-blueprint.jpg";
import { Download, Eye } from "lucide-react";

const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-gradient-hero text-primary-foreground noise">
      {/* Animated grid */}
      <div className="absolute inset-0 opacity-30" aria-hidden>
        <div
          className="absolute inset-0 animate-grid-pan"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--accent) / 0.18) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--accent) / 0.18) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse at 30% 50%, black 30%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse at 30% 50%, black 30%, transparent 80%)",
          }}
        />
      </div>
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="absolute block h-1 w-1 rounded-full bg-accent/60 animate-float-particle"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 6) * 0.8}s`,
              animationDuration: `${8 + (i % 5) * 2}s`,
            }}
          />
        ))}
      </div>
      <img
        src={heroImg}
        alt="Engineering blueprint of an EV battery harness assembly"
        width={1600}
        height={1200}
        className="absolute right-0 top-0 h-full w-2/3 object-cover opacity-40 mix-blend-luminosity"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--ink))] via-[hsl(var(--ink)/0.85)] to-transparent" aria-hidden />

      <div className="container relative z-10 flex min-h-screen flex-col justify-between pt-32 pb-12">
        <div className="max-w-4xl animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <p className="font-mono text-sm uppercase tracking-[0.3em] text-accent mb-6">Hi, it's me</p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] font-semibold tracking-tighter text-balance">
            Dhivya<br />
            Shree<span className="text-accent">.</span>
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-sm uppercase tracking-widest">
            <span className="text-accent">◆ Design Engineer</span>
            <span className="opacity-60">EV Harness · CAD (Computer Aided Design)</span>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/Resume_DHIVYA_SHREE_S.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              className="group inline-flex items-center gap-3 bg-accent text-accent-foreground px-6 py-3 font-mono text-xs uppercase tracking-[0.25em] neon-accent rounded-sm"
            >
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              Download Resume
            </a>
            <a
              href="/Resume_DHIVYA_SHREE_S.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View resume in a new tab"
              className="group inline-flex items-center gap-2 text-primary-foreground px-4 py-3 font-mono text-xs uppercase tracking-[0.25em] neon-outline rounded-sm hover:text-accent"
            >
              <Eye className="h-4 w-4 transition-transform group-hover:scale-110" />
              View Resume
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-3 text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-[0.25em] neon-outline rounded-sm hover:text-accent"
            >
              Get in touch →
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 border-t border-foreground/20 pt-8 animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest opacity-50 mb-2">Discipline</p>
            <p className="font-display text-xl">Electrical & Industrial Design</p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest opacity-50 mb-2">Focus</p>
            <p className="font-display text-xl">EV Wire Harness · Solid Modeling</p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest opacity-50 mb-2">Toolchain</p>
            <p className="font-display text-xl">CATIA V5 · Fusion 360 · AutoCAD Electrical · MATLAB</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
