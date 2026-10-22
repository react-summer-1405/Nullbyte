import { createBrowserRouter } from "react-router-dom";
import Login from "../../pages/authentication/login/Login";
import SignUp from "../../pages/authentication/signUp/SignUp";
import SignUpSetPassword from "../../pages/authentication/signUp/SignUpSetPassword";
import SetNewPassword from "../../pages/authentication/resetPassword/SetNewPassword";
import ResetPassword from "../../pages/authentication/resetPassword/ResetPassword";
import VerifyMessage from "../../pages/authentication/signUp/VerifyMessage";
import Landing from "../../pages/landing";
import ErrorPage from "../../pages/error/ErrorPage";
import CoursesList from "../../pages/coursesList/CoursesList";

const Router = createBrowserRouter([
  { element: <Login />, path: "/login" },
  { element: <SignUp />, path: "/sendverifymessage" },
  { element: <SignUpSetPassword />, path: "/register" },
  { element: <ResetPassword />, path: "/forgetpassword" },
  { element: <VerifyMessage />, path: "/sendcode" },
  { element: <SetNewPassword />, path: "/resetpassword/:code" },
  { element: <Landing />, path: "/" },
  { element: <ErrorPage />, path: "*" },
  { element: <CoursesList />, path: "/courses" },
]);

export default Router;
