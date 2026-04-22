import Layout from "@/components/portfolio/Layout";
import Experience from "@/components/portfolio/Experience";
import PageTransition from "@/components/portfolio/PageTransition";
import { useEffect } from "react";

const ExperiencePage = () => {
  useEffect(() => { document.title = "Experience — Dhivya Shree S"; }, []);
  return <Layout><PageTransition><div className="pt-12"><Experience /></div></PageTransition></Layout>;
};
export default ExperiencePage;
