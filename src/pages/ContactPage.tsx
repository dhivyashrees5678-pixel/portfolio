import Layout from "@/components/portfolio/Layout";
import Contact from "@/components/portfolio/Contact";
import PageTransition from "@/components/portfolio/PageTransition";
import { useEffect } from "react";

const ContactPage = () => {
  useEffect(() => { document.title = "Contact — Dhivya Shree S"; }, []);
  return (
    <Layout>
      <PageTransition>
        <div className="pt-12">
          <Contact />
        </div>
      </PageTransition>
    </Layout>
  );
};
export default ContactPage;
