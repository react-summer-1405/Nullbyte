import HeaderSection from "../../components/organism/contractUs/headerSection/HeaderSection";
import Map from "../../components/organism/contractUs/map/Map";
import SendMessage from "../../components/organism/contractUs/sendMessage/SendMessage";
import SubSection from "../../components/organism/contractUs/Subsection/SubSection";
// import Header from "../../components/organism/header/Header";
// import Footer from "../../components/organism/footer/Footer";

const ContractUs = () => {
  return (
    <div className="flex   flex-col gap-12 bg-landing-background  ">
      {/* <Header /> */}
      <div className="flex mt-5 git statusanimate__animated animate__fadeInUp flex-col gap-12 items-center">
        <HeaderSection />
        <SubSection />
        <SendMessage />
        <Map />
      </div>

      {/* <Footer /> */}
    </div>
  );
};

export default ContractUs;
