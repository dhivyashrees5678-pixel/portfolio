import Layout from "@/components/portfolio/Layout";
import About from "@/components/portfolio/About";
import PageTransition from "@/components/portfolio/PageTransition";
import { useEffect } from "react";

const AboutPage = () => {
  useEffect(() => { document.title = "About — Dhivya Shree S"; }, []);
  return <Layout><PageTransition><div className="pt-14"><About /></div></PageTransition></Layout>;
};
export default AboutPage;
