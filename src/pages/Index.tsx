import Hero from "@/components/portfolio/Hero";
import Layout from "@/components/portfolio/Layout";
import PageTransition from "@/components/portfolio/PageTransition";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Dhivya Shree S — Design Engineer Portfolio";
    const desc = "Portfolio of Dhivya Shree S, Design Engineer specialising in EV electrical wire harness design and mechanical CAD using CATIA V5 and Fusion 360.";
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'description'); document.head.appendChild(m); }
    m.setAttribute('content', desc);
  }, []);

  return (
    <Layout>
      <PageTransition>
        <Hero />
      </PageTransition>
    </Layout>
  );
};

export default Index;
