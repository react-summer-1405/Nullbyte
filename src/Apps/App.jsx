
import { RouterProvider } from "react-router-dom";
import "../assets/style/font.css";
import "../assets/style/index.css";

import Router from "./router/Router";
import { Toaster } from "react-hot-toast";
import LanguageToggle from "../components/language/LanguageToggle";
import ChatBot from "../components/organism/chatBot/chatBot";
function App() {
  return (
    <>
      <LanguageToggle />
      <RouterProvider router={Router} />
      <ChatBot />
      <Toaster />
    </>
  );
}

export default App;
