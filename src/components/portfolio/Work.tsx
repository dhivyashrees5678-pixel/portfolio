import ProjectSlideshow from "./ProjectSlideshow";
import Reveal from "./Reveal";
import excavator1 from "@/assets/projects/cat-excavator-1.jpg";
import excavator2 from "@/assets/projects/cat-excavator-2.jpg";
import excavator3 from "@/assets/projects/cat-excavator-3.jpg";
import excavator4 from "@/assets/projects/cat-excavator-4.jpg";
import ev1 from "@/assets/projects/ev-powertrain-1.png";
import ev2 from "@/assets/projects/ev-powertrain-2.png";
import ev3 from "@/assets/projects/ev-powertrain-3.png";
import ev4 from "@/assets/projects/ev-powertrain-4.png";
import ev5 from "@/assets/projects/ev-powertrain-5.png";
import ev6 from "@/assets/projects/ev-powertrain-6.png";
import ev7 from "@/assets/projects/ev-powertrain-7.png";
import ev8 from "@/assets/projects/ev-powertrain-8.png";
import ev9 from "@/assets/projects/ev-powertrain-9.png";
import ev10 from "@/assets/projects/ev-powertrain-10.png";
import lv1 from "@/assets/projects/lv-harness-1.png";
import lv2 from "@/assets/projects/lv-harness-2.png";
import lv3 from "@/assets/projects/lv-harness-3.png";
import lv4 from "@/assets/projects/lv-harness-4.png";
import lv5 from "@/assets/projects/lv-harness-5.png";
import lv6 from "@/assets/projects/lv-harness-6.png";
import lv7 from "@/assets/projects/lv-harness-7.png";
import lv8 from "@/assets/projects/lv-harness-8.png";
import lv9 from "@/assets/projects/lv-harness-9.png";
import lv10 from "@/assets/projects/lv-harness-10.png";
import ms1 from "@/assets/projects/motorsport-1.png";
import ms2 from "@/assets/projects/motorsport-2.png";
import ms3 from "@/assets/projects/motorsport-3.png";
import ms4 from "@/assets/projects/motorsport-4.png";
import ms5 from "@/assets/projects/motorsport-5.png";
import ms6 from "@/assets/projects/motorsport-6.png";
import ms7 from "@/assets/projects/motorsport-7.png";
import shred1 from "@/assets/projects/shredder-1.jpeg";
import shred2 from "@/assets/projects/shredder-2.jpeg";
import shred3 from "@/assets/projects/shredder-3.jpeg";
import shred4 from "@/assets/projects/shredder-4.jpeg";
import steamVideo from "@/assets/projects/steam-engine.mp4";
import bat1 from "@/assets/projects/battery-1.png";
import bat2 from "@/assets/projects/battery-2.png";
import bat3 from "@/assets/projects/battery-3.png";
import bat4 from "@/assets/projects/battery-4.png";
import bat5 from "@/assets/projects/battery-5.png";
import bat6 from "@/assets/projects/battery-6.png";
import bat7 from "@/assets/projects/battery-7.png";
import bat8 from "@/assets/projects/battery-8.png";
import bat9 from "@/assets/projects/battery-9.png";
import bat10 from "@/assets/projects/battery-10.png";
import v12_1 from "@/assets/projects/v12-1.png";
import v12_2 from "@/assets/projects/v12-2.jpeg";
import v12_3 from "@/assets/projects/v12-3.jpeg";
import v12_4 from "@/assets/projects/v12-4.jpeg";
import v12_5 from "@/assets/projects/v12-5.jpeg";
import v12_6 from "@/assets/projects/v12-6.jpeg";
import v12_7 from "@/assets/projects/v12-7.jpeg";
import v12_8 from "@/assets/projects/v12-8.jpeg";
import v12_9 from "@/assets/projects/v12-9.jpeg";

type Project = {
  num: string;
  title: string;
  desc: string;
  tags: string[];
  images: string[];
  video?: string;
};

const harness: Project[] = [
  {
    num: "01",
    title: "Traction Battery Assembly",
    desc: "Front EDU HVIL harness, ancillary HVIL harness and supporting wire routings for the EV battery pack.",
    tags: ["HVIL", "Battery Pack", "EDU"],
    images: [bat1, bat4, bat5, bat6, bat2, bat3, bat7, bat8, bat9, bat10],
  },
  {
    num: "02",
    title: "EV Powertrain Project",
    desc: "Wire harness of front & rear motor, front & rear inverter, and junction box harness — solving intricate routings with precise clearances.",
    tags: ["Powertrain", "Inverter", "Motor"],
    images: [ev3, ev2, ev1, ev4, ev5, ev6, ev7, ev8, ev9, ev10],
  },
  {
    num: "03",
    title: "Low Voltage Harness Design",
    desc: "BIW front cabinet, dashboard and under-seat wire harness, including routing of various connectors and support parts.",
    tags: ["BIW", "LV", "Dashboard"],
    images: [lv1, lv2, lv3, lv4, lv5, lv6, lv7, lv8, lv9, lv10],
  },
  {
    num: "04",
    title: "Motorsport Racing Harness",
    desc: "Routing wires between pressure sensors, thermal sensors, ECU, ECMs, valves and support parts.",
    tags: ["ECU", "Sensors", "Race"],
    images: [ms1, ms2, ms3, ms4, ms5, ms6, ms7],
  },
];

const mech: Project[] = [
  {
    num: "05",
    title: "Steam Engine",
    desc: "Design and simulation in DMU Kinematic Workbench with precise 3D part modelling and functional motion simulation.",
    tags: ["CATIA V5", "DMU", "Kinematics"],
    images: [],
    video: steamVideo,
  },
  {
    num: "06",
    title: "Shredding Machine",
    desc: "3D part design and real-world working simulation of a conventional shredding machine, focusing on deep rotational mechanisms.",
    tags: ["CATIA V5", "Mechanism"],
    images: [shred1, shred2, shred3, shred4],
  },
  {
    num: "07",
    title: "V12 Engine Assembly",
    desc: "Designed, assembled and rendered the main components — crankshaft, pistons, connecting rods, camshaft, valvetrain, cylinder block and manifolds.",
    tags: ["Fusion 360", "Render", "Assembly"],
    images: [v12_1, v12_2, v12_3, v12_4, v12_5, v12_6, v12_7, v12_8, v12_9],
  },
  {
    num: "08",
    title: "CAT Excavator",
    desc: "Analysed and designed the frontal area to learn static device motion simulation of hydraulics.",
    tags: ["Fusion 360", "Hydraulics"],
    images: [excavator1, excavator2, excavator3, excavator4],
  },
];

const ProjectCard = ({ p }: { p: Project }) => (
  <Reveal>
    <article className="group h-full border border-border bg-background hover:border-accent transition-colors overflow-hidden">
      <ProjectSlideshow images={p.images} alt={p.title} video={p.video} />
      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 mb-3">
          <span className="font-mono text-sm text-accent">{p.num}</span>
          <div className="flex flex-wrap gap-2 justify-end">
            {p.tags.map((t) => (
              <span key={t} className="font-mono text-[10px] uppercase tracking-widest border border-border px-2 py-1">
                {t}
              </span>
            ))}
          </div>
        </div>
        <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight leading-tight mb-3 group-hover:text-accent transition-colors">
          {p.title}
        </h3>
        <p className="text-foreground/70 leading-relaxed">{p.desc}</p>
      </div>
    </article>
  </Reveal>
);

const Work = () => {
  return (
    <section id="work" className="py-32 bg-background">
      <div className="container">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-4">— Selected Work</p>
            <h2 className="font-display text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight max-w-3xl text-balance">
              CAD projects, from harness to horsepower.
            </h2>
          </div>
        </div>

        <div className="mb-24">
          <div className="flex items-center gap-4 mb-8">
            <span className="h-px w-12 bg-accent" />
            <h3 className="font-mono text-sm uppercase tracking-[0.3em]">
              CATIA V5 — Electrical Harness Workbench
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {harness.map((p) => <ProjectCard key={p.num} p={p} />)}
          </div>
          <div className="mt-6 border-t border-border py-6 font-mono text-sm text-muted-foreground">
            <span className="text-accent mr-4">+</span> Other designs: Gearbox harness · Underbody harness
          </div>
        </div>

        <div>
          <div className="flex items-center gap-4 mb-8">
            <span className="h-px w-12 bg-accent" />
            <h3 className="font-mono text-sm uppercase tracking-[0.3em]">
              Mechanical · CATIA V5 & Fusion 360
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {mech.map((p) => <ProjectCard key={p.num} p={p} />)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
