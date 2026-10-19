import { Outlet } from "react-router-dom";
import Header from "../components/organism/header/Header";
import Footer from "../components/organism/footer/Footer";

function MainLayout() {
  return (
    <div className="bg-layout-background">
      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;