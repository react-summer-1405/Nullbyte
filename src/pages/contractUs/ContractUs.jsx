import HeaderSection from "../../components/organism/contractUs/headerSection/HeaderSection";
import Map from "../../components/organism/contractUs/map/Map";
import SendMessage from "../../components/organism/contractUs/sendMessage/SendMessage";
import SubSection from "../../components/organism/contractUs/Subsection/SubSection";
import Header from "../../components/organism/header/Header";
import Footer from "../../components/organism/footer/Footer";
import { useState, useEffect } from "react";
const ContractUs = () => {
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSkeleton(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="flex   flex-col gap-12 bg-landing-background  ">
      <Header />
      <div className="flex animate__animated animate__fadeInUp flex-col gap-12 items-center">
        <HeaderSection showSkeleton={showSkeleton} />
        <SubSection showSkeleton={showSkeleton} />
        <SendMessage showSkeleton={showSkeleton} />
        <Map showSkeleton={showSkeleton} />
      </div>

      <Footer />
    </div>
  );
};

export default ContractUs;
