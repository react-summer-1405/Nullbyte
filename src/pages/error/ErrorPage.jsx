import Error from "../../components/organism/error/Error";
import Header from "../../components/organism/header/Header";
import Footer from "../../components/organism/footer/Footer";
const ErrorPage = () => {
  return (
    <div className="bg-landing-background">
      <Header />
      <Error />
      <Footer />
    </div>
  );
};

export default ErrorPage;
