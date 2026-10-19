import LoginForm from "../../../form/authForm/LoginForm";
import Primary from "../Primary";

const Step1 = () => {
  return (
    <div
      className="
      
        relative z-1000  mx-auto
        flex flex-col items-center justify-center
        gap-8
        w-[clamp(320px,80vw,403px)]
        min-h-[clamp(600px,85vh,725px)]
        px-4 py-8
        shadow-lg
        bg-form-background rounded-3xl  
      "
    >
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
