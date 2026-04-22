import Layout from "@/components/portfolio/Layout";
import Skills from "@/components/portfolio/Skills";
import PageTransition from "@/components/portfolio/PageTransition";
import { useEffect } from "react";

const SkillsPage = () => {
  useEffect(() => { document.title = "Skills — Dhivya Shree S"; }, []);
  return <Layout><PageTransition><div className="pt-14"><Skills /></div></PageTransition></Layout>;
};
export default SkillsPage;
