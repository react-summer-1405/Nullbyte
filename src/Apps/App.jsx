import { RouterProvider } from "react-router-dom";
import "../assets/style/font.css";
import "../assets/style/index.css";

import Router from "./router/Router";
import { Toaster } from "react-hot-toast";
function App() {
  return (
    <>
      <RouterProvider router={Router} />
      <Toaster />
    </>
  );
}
export default App;
