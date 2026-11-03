import SetPasswordForm from "../../../form/authForm/SetPasswordForm";
import Primary from "../Primary";

const ResetPassword2 = () => {
  return (
    <div
      className=" mt-50  z-1000     relative  mx-auto
      animate__animated animate__fadeInUp
        flex flex-col items-center justify-center
        gap-8
        w-[clamp(300px,80vw,403px)]
        min-h-[clamp(600px,85vh,725px)]
        px-4 py-8
        shadow-lg
        bg-form-background rounded-3xl  "
    >
      <Primary
        title={"فراموشی رمز عبور"}
        subTitle={"رمز عبور جدید برای خود تعیین کنید"}
      />
      <SetPasswordForm />
    </div>
  );
};

export default ResetPassword2;
