import { RouterProvider } from "react-router-dom";
import "../assets/style/font.css";
import "../assets/style/index.css";
<<<<<<< HEAD

import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Landing from "../pages/landing";

=======
import Router from "./router/Router";
import { Toaster } from "react-hot-toast";
>>>>>>> 2e8316e867353251cbb9b8f6c454ba25abd59ddd
function App() {
  return (
    <>
      <RouterProvider router={Router} />
      <Toaster />
    </>
  );
}
export default App;
