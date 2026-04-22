import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2 } from "lucide-react";
import { useLightbox } from "./Lightbox";

type Props = {
  images: string[];
  alt: string;
  autoPlay?: boolean;
  video?: string;
};

const ProjectSlideshow = ({ images, alt, autoPlay = true, video }: Props) => {
  const [idx, setIdx] = useState(0);
  const { open } = useLightbox();
  const hasImages = images.length > 0;
  const total = images.length;

  useEffect(() => {
    if (!autoPlay || total <= 1 || video) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % total), 4500);
    return () => clearInterval(t);
  }, [autoPlay, total, video]);

  if (video) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <video
          src={video}
          autoPlay
          loop
          muted
          playsInline
          aria-label={alt}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const prev = () => setIdx((i) => (i - 1 + total) % total);
  const next = () => setIdx((i) => (i + 1) % total);

  if (!hasImages) {
    return (
      <div className="aspect-[16/10] bg-gradient-to-br from-secondary to-muted flex flex-col items-center justify-center gap-3">
        <ImageIcon className="h-10 w-10 text-muted-foreground" strokeWidth={1.25} />
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground text-center px-4">
          Add images to display slideshow
        </p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-secondary group">
      {images.map((src, i) => (
        <button
          key={src + i}
          type="button"
          onClick={() => open(images, idx)}
          aria-label={`Open ${alt} image ${i + 1} full screen`}
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 cursor-zoom-in ${
            i === idx ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <img
            src={src}
            alt={`${alt} — image ${i + 1}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </button>
      ))}

      <div className="absolute top-3 left-3 h-9 w-9 grid place-items-center bg-background/80 backdrop-blur border border-border opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <Maximize2 className="h-4 w-4" />
      </div>

      {total > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 grid place-items-center bg-background/80 backdrop-blur border border-border opacity-0 group-hover:opacity-100 transition-opacity hover:bg-accent hover:text-accent-foreground hover:border-accent"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 grid place-items-center bg-background/80 backdrop-blur border border-border opacity-0 group-hover:opacity-100 transition-opacity hover:bg-accent hover:text-accent-foreground hover:border-accent"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-background/80 backdrop-blur px-3 py-1.5 border border-border">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Go to image ${i + 1}`}
                className={`h-1.5 transition-all ${
                  i === idx ? "w-6 bg-accent" : "w-1.5 bg-foreground/30 hover:bg-foreground/60"
                }`}
              />
            ))}
          </div>

          <div className="absolute top-3 right-3 font-mono text-[10px] uppercase tracking-widest bg-background/80 backdrop-blur px-2 py-1 border border-border">
            {idx + 1} / {total}
          </div>
        </>
      )}
    </div>
  );
};

export default ProjectSlideshow;
