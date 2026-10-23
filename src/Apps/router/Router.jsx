import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import Login from "../../pages/authentication/login/Login";
import SignUp from "../../pages/authentication/signUp/SignUp";
import SignUpSetPassword from "../../pages/authentication/signUp/SignUpSetPassword";
import SetNewPassword from "../../pages/authentication/resetPassword/SetNewPassword";
import ResetPassword from "../../pages/authentication/resetPassword/ResetPassword";
import VerifyMessage from "../../pages/authentication/signUp/VerifyMessage";
import Landing from "../../pages/landing";
import CourseDetail from "../../pages/CourseDetail";
import ErrorPage from "../../pages/error/ErrorPage";
import NewsList from "../../pages/NewsList";

const Router = createBrowserRouter([
  { element: <Login />, path: "/login" },
  { element: <SignUp />, path: "/sendverifymessage" },
  { element: <SignUpSetPassword />, path: "/register" },
  { element: <ResetPassword />, path: "/forgetpassword" },
  { element: <VerifyMessage />, path: "/sendcode" },
  { element: <SetNewPassword />, path: "/resetpassword/:code" },

  {
    element: <MainLayout />,
    children: [
      { element: <Landing />, path: "/" },
      { element: <CourseDetail />,path: "/course/:courseId" }    
    ],
  },

  { element: <ErrorPage />, path: "*" },
  { element: <NewsList />, path: "/newsList" },
]);

export default Router;
