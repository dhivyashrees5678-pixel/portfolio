import Layout from "@/components/portfolio/Layout";
import Work from "@/components/portfolio/Work";
import PageTransition from "@/components/portfolio/PageTransition";
import { useEffect } from "react";

const WorkPage = () => {
  useEffect(() => { document.title = "Work — Dhivya Shree S"; }, []);
  return <Layout><PageTransition><div className="pt-14"><Work /></div></PageTransition></Layout>;
};
export default WorkPage;
