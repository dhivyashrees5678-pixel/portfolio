import { ExternalLink, Maximize2 } from "lucide-react";
import { useLightbox } from "./Lightbox";
import Reveal from "./Reveal";
import catiaBA from "@/assets/certs/catia-beginner-advanced.jpg";
import catiaEH from "@/assets/certs/catia-electrical-harness.jpg";
import catiaHV from "@/assets/certs/catia-hv-harness.jpg";
import matlab from "@/assets/certs/matlab-onramp.png";
import simulink from "@/assets/certs/simulink-onramp.jpeg";
import nptel from "@/assets/certs/nptel-additive.jpg";

type Cert = {
  title: string;
  issuer: string;
  url: string;
  image?: string;
};

const certs: Cert[] = [
  {
    title: "CATIA V5 — Electric Vehicle High Voltage Harness Design",
    issuer: "Udemy",
    url: "https://www.udemy.com/certificate/UC-da0b8ea2-046d-4e1a-8758-a11af0976bbe/",
    image: catiaHV,
  },
  {
    title: "CATIA V5 Electrical Harness Design — Automotive & Industrial",
    issuer: "Udemy",
    url: "https://www.udemy.com/certificate/UC-a2d0aa5c-f238-4a0f-8a66-cd94bde2bf09/",
    image: catiaEH,
  },
  {
    title: "CATIA V5 Beginner to Advanced — Automotive and Industrial",
    issuer: "Udemy",
    url: "https://www.udemy.com/certificate/UC-9375258c-d815-40a3-a11b-46d01ac4877b/",
    image: catiaBA,
  },
  {
    title: "MATLAB Onramp",
    issuer: "MathWorks",
    url: "https://matlabacademy.mathworks.com/details/matlab-onramp/gettingstarted",
    image: matlab,
  },
  {
    title: "Simulink Onramp",
    issuer: "MathWorks",
    url: "https://matlabacademy.mathworks.com/details/simulink-onramp/simulink",
    image: simulink,
  },
  {
    title: "Navigating Latest Trends in Additive Manufacturing Landscape",
    issuer: "NPTEL · IIT Bombay",
    url: "https://nptel.ac.in/",
    image: nptel,
  },
];

const Certifications = () => {
  const { open } = useLightbox();
  const allImages = certs.map((c) => c.image).filter(Boolean) as string[];

  return (
    <section id="certifications" className="py-32 bg-background">
      <div className="container">
        <Reveal>
          <div className="mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-4">— Certifications</p>
            <h2 className="font-display text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight max-w-3xl text-balance">
              Continuous learning, <em className="text-accent not-italic">verified</em>.
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((c, i) => {
            const imgIndex = c.image ? allImages.indexOf(c.image) : -1;
            return (
              <Reveal key={c.title} delay={i * 0.05}>
                <article className="group h-full border border-border bg-card hover:border-accent transition-colors overflow-hidden flex flex-col">
                  {c.image ? (
                    <button
                      type="button"
                      onClick={() => open(allImages, imgIndex)}
                      aria-label={`Open ${c.title} certificate full screen`}
                      className="relative aspect-[4/3] overflow-hidden bg-secondary cursor-zoom-in"
                    >
                      <img
                        src={c.image}
                        alt={`${c.title} certificate`}
                        loading="lazy"
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3 right-3 h-9 w-9 grid place-items-center bg-background/80 backdrop-blur border border-border opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="h-4 w-4" />
                      </div>
                    </button>
                  ) : (
                    <div className="aspect-[4/3] bg-gradient-to-br from-secondary to-muted flex items-center justify-center">
                      <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                        {c.issuer}
                      </span>
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-3">{c.issuer}</p>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-xl font-semibold leading-tight hover:text-accent transition-colors"
                    >
                      {c.title}
                    </a>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors"
                    >
                      <ExternalLink className="h-3 w-3" />
                      View credential
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
