import Layout from "@/components/portfolio/Layout";
import Achievements from "@/components/portfolio/Achievements";
import PageTransition from "@/components/portfolio/PageTransition";
import { useEffect } from "react";

const AchievementsPage = () => {
  useEffect(() => { document.title = "Achievements — Dhivya Shree S"; }, []);
  return <Layout><PageTransition><div className="pt-12"><Achievements /></div></PageTransition></Layout>;
};
export default AchievementsPage;
