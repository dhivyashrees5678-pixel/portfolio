import { createContext, useContext, useState, ReactNode, useCallback } from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";

type Ctx = { open: (images: string[], index?: number) => void };
const LightboxCtx = createContext<Ctx>({ open: () => {} });

export const useLightbox = () => useContext(LightboxCtx);

export const LightboxProvider = ({ children }: { children: ReactNode }) => {
  const [slides, setSlides] = useState<{ src: string }[]>([]);
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback((images: string[], i = 0) => {
    setSlides(images.map((src) => ({ src })));
    setIndex(i);
    setIsOpen(true);
  }, []);

  return (
    <LightboxCtx.Provider value={{ open }}>
      {children}
      <Lightbox
        open={isOpen}
        close={() => setIsOpen(false)}
        index={index}
        slides={slides}
        plugins={[Zoom, Counter]}
        carousel={{ finite: slides.length <= 1 }}
        zoom={{ maxZoomPixelRatio: 4, scrollToZoom: true }}
        controller={{ closeOnBackdropClick: true }}
      />
    </LightboxCtx.Provider>
  );
};
