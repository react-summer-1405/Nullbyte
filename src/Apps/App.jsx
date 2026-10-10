import HeroSection from '../components/organism/landing/hero/HeroSection';
import '../assets/style/font.css';
import '../assets/style/index.css';
import Header from "../components/organism/header/Header";
import Footer from "../components/organism/footer/Footer";
import InputOrganism from "../components/atom/codeInput/InputOrganism";

function App() {
  return (
    <div>
      <Header/>
      <HeroSection />
      <InputOrganism
        label={"klnvlkdn"}
        width={"272px"}
        height={"40px"}
        radius={"12px"}
        input={true}
        isLabel={true}
        them={"default"}
      />
      <Footer/>
    </div>
  );
}

export default App;

