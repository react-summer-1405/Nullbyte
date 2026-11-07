import { Outlet, ScrollRestoration } from "react-router-dom";
import Header from "../components/organism/header/Header";
import Footer from "../components/organism/footer/Footer";

function MainLayout() {
  return (
    <div className="bg-layout-background p-2">
      <Header />

      <main>
        <Outlet />
        <ScrollRestoration />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
