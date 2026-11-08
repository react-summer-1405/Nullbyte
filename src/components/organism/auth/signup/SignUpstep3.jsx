import Primary from "../Primary";
import { Link } from "react-router-dom";
import SignUpFormPassword from "../../../form/authForm/SignUpFormPassword";
const SignUpstep3 = () => {
  return (
    <div
      className=" mt-50  z-1000     relative  mx-auto
        flex flex-col items-center justify-center
        gap-8
        w-[clamp(300px,80vw,403px)]
        min-h-[clamp(600px,85vh,725px)]
        px-4 py-8
        shadow-lg
        bg-form-background rounded-3xl
        animate__animated animate__fadeInUp  "
    >
      <Primary
        title={"ایجاد حساب کاربری"}
        subTitle={"لطفا شماره موبایل یا ایمیل خود را وارد کنید"}
      />
      <SignUpFormPassword />
      <div className="relative flex flex-wrap justify-center gap-1 text-[clamp(12px,3.5vw,16px)]">
        <p className="text-text-remember">حساب کاربری دارید؟</p>
        <Link to={"/login"} className="text-link-signup cursor-pointer">
          وارد شوید
        </Link>
      </div>
    </div>
  );
};

export default SignUpstep3;
