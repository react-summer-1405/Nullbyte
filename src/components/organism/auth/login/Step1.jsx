import { useNavigate } from "react-router-dom";
import LoginForm from "../../../form/authForm/LoginForm";
import Primary from "../Primary";

const Step1 = () => {
  const navigate = useNavigate();
  return (
    <div
      className="
        mt-30
        relative z-1000  mx-auto 
        animate__animated animate__fadeInUp
        flex flex-col items-center justify-center
        gap-8
        w-[clamp(320px,80vw,403px)]
        min-h-[clamp(600px,85vh,725px)]
        px-4 py-8
        shadow-lg
        bg-form-background rounded-3xl  
      "
    >
      <div
        onClick={() => {
          navigate("/");
        }}
        className=" text-primary-default flex justify-center items-center gap-3 absolute top-0 cursor-pointer right-0 m-2  "
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          x="0px"
          y="0px"
          width="40"
          height="40"
          viewBox="0 0 48 48"
          className="fill-primary-default"
        >
          <path d="M39.5,43h-9c-1.381,0-2.5-1.119-2.5-2.5v-9c0-1.105-0.895-2-2-2h-4c-1.105,0-2,0.895-2,2v9c0,1.381-1.119,2.5-2.5,2.5h-9	C7.119,43,6,41.881,6,40.5V21.413c0-2.299,1.054-4.471,2.859-5.893L23.071,4.321c0.545-0.428,1.313-0.428,1.857,0L39.142,15.52	C40.947,16.942,42,19.113,42,21.411V40.5C42,41.881,40.881,43,39.5,43z"></path>
        </svg>
        <p>صفحه اصلی</p>
      </div>
      <Primary
        title={"ورود به حساب کاربری"}
        subTitle={"لطفا شماره موبایل یا ایمیل خود را وارد کنید"}
        className={"w-full h-auto "}
      />
      <LoginForm />
    </div>
  );
};

export default Step1;
