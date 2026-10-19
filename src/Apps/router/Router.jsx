import { createBrowserRouter } from "react-router-dom";
import Login from "../../pages/authentication/login/Login";
import SignUp from "../../pages/authentication/signUp/SignUp";
import SignUpSetPassword from "../../pages/authentication/signUp/SignUpSetPassword";
import SetNewPassword from "../../pages/authentication/resetPassword/SetNewPassword";
import ResetPassword from "../../pages/authentication/resetPassword/ResetPassword";
import VerifyMessage from "../../pages/authentication/signUp/VerifyMessage";

const Router = createBrowserRouter([
  { element: <Login />, path: "/login" },
  { element: <SignUp />, path: "/sendverifymessage" },
  { element: <SignUpSetPassword />, path: "/register" },
  { element: <ResetPassword />, path: "/forgetpassword" },
  { element: <VerifyMessage />, path: "/sendcode" },
  { element: <SetNewPassword />, path: "/resetpassword/:code" },
]);

export default Router;
