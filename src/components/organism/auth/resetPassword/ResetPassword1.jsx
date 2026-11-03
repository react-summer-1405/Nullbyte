import Primary from "../Primary";
import ResetPasswordForm from "../../../form/authForm/ResetPasswordForm";
const ResetPassword1 = () => {
  return (
    <div
      className="     
        mt-50 
        relative mx-auto bottom-16
        animate__animated animate__fadeInUp
        flex flex-col items-center justify-start
        gap-8
        z-1000
        w-[clamp(300px,85vw,403px)]
        min-h-[clamp(400px,60vh,535px)]
        max-h-150
        px-4 py-8
        shadow-lg
        bg-form-background rounded-3xl  "
    >
      <Primary
        title={"فراموشی رمز عبور"}
        subTitle={"ایمیل خود را برای تغییر رمز درخواست وارد کنید"}
      />
      <ResetPasswordForm />
    </div>
  );
};

export default ResetPassword1;
