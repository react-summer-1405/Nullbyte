
import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../../layouts/MainLayout";
import PanelLayout from "../../layouts/panel/PanelLayout";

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
import CoursesList from "../../pages/coursesList/CoursesList";
import ContractUs from "../../pages/contractUs/ContractUs";
import NewsDetail from "../../pages/NewsDetail";

import Skeleton from "../../components/organism/courses/skeleton/Skeleton";
import TeachersList from "../../pages/teachersList/TeachersList";
import TeacherDetails from "../../pages/teacherDetails/TeacherDetails";
import Profile from "../../components/organism/profile/Profile";

import Dashboard from "../../components/organism/panel/content/dashboard/Dashboard";
import UserCourses from "../../components/organism/panel/content/userCourses/UserCourses";
import UserFavoriteCourses from "../../components/organism/panel/content/userFavoriteCourses/UserFavoriteCourses";
import UserFavoriteNews from "../../components/organism/panel/content/userFavoriteNews/UserFavoriteNews";
import UserReserved from "../../components/organism/panel/content/userReserved/UserReserved";
import TwoStepVerify from "../../components/organism/panel/content/twiStepVerify/TwoStepVerify";
import Payment from "../../components/organism/panel/content/payment/Payment";

import UserTickets from "../../pages/panelTickets/UserTickets";
import CreateTicket from "../../pages/panelTickets/CreateTicket";
import TicketChat from "../../pages/panelTickets/TicketChat";

import MyComments from "../../components/organism/panel/content/myComments/MyComments";
import MultiAccount from "../../components/organism/panel/content/multiAccount/MultiAccount";
import Assignments from "../../components/organism/panel/content/assignments/Assignments";
import UserMeetings from "../../components/organism/panel/content/userMeetings/UserMeetings";

import MeetingRoom from "../../pages/meetingRoom/MeetingRoom";

const Router = createBrowserRouter([

  { element: <Login />, path: "/login" },
  { element: <SignUp />, path: "/sendverifymessage" },
  { element: <SignUpSetPassword />, path: "/register" },
  { element: <ResetPassword />, path: "/forgetpassword" },
  { element: <VerifyMessage />, path: "/sendcode" },
  { element: <SetNewPassword />, path: "/resetpassword/:code" },

  { element: <Skeleton />, path: "/skeleton" },


  {
    element: <MainLayout />,
    children: [
      { element: <Landing />, path: "/" },
      { element: <NewsDetail />, path: "/news/:newsId" },
      { element: <CourseDetail />, path: "/course/:courseId" },
      { element: <TeachersList />, path: "/teacherslist" },
      { element: <TeacherDetails />, path: "/teacherdetails/:teacherId" },
      { element: <CoursesList />, path: "/courses" },
      { element: <NewsList />, path: "/newsList" },
      { element: <ContractUs />, path: "/contractus" },
    ],
  },


  {
    element: <PanelLayout />,
    children: [
      { element: <Dashboard />, path: "/dashboard" },
      { element: <UserCourses />, path: "/usercourses" },
      { element: <UserFavoriteCourses />, path: "/userfavoritecourses" },
      { element: <UserFavoriteNews />, path: "/userfavoritenews" },
      { element: <Profile />, path: "/profile" },
      { element: <TwoStepVerify />, path: "/twostepverify" },
      { element: <UserReserved />, path: "/userreserved" },
      { element: <Payment />, path: "/payment" },
      { element: <UserTickets />, path: "/usertickets" },
      { element: <CreateTicket />, path: "/createticket" },
      { element: <TicketChat />, path: "/userticket/:id" },
      { element: <MyComments />, path: "/usercomments" },
      { element: <MultiAccount />, path: "/multiaccount" },
      { element: <Assignments />, path: "/assignments" },
      { element: <UserMeetings />, path: "/usermeetings" },


      { element: <MeetingRoom />, path: "/meeting-room/:id" },
    ],
  },


  { element: <ErrorPage />, path: "*" },
]);

export default Router;
