import Layout from "@/components/portfolio/Layout";
import Certifications from "@/components/portfolio/Certifications";
import PageTransition from "@/components/portfolio/PageTransition";
import { useEffect } from "react";

const CertificationsPage = () => {
  useEffect(() => { document.title = "Certifications — Dhivya Shree S"; }, []);
  return <Layout><PageTransition><div className="pt-12"><Certifications /></div></PageTransition></Layout>;
};
export default CertificationsPage;
