import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Nav from "./Nav";
import BackToTop from "./BackToTop";
import { LightboxProvider } from "./Lightbox";

const Layout = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <LightboxProvider>
      <div className="min-h-screen bg-background flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <BackToTop />
      </div>
    </LightboxProvider>
  );
};

export default Layout;
