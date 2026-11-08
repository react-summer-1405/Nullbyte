import Primary from "../Primary";

import SignUpForm from "../../../form/authForm/SignUpForm";
const SignUpStep1 = () => {
  return (
    <div
      className="      
      mt-50
        relative bottom-20 mx-auto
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
        title={"ایجاد حساب کاربری"}
        subTitle={"لطفا شماره موبایل یا ایمیل خود را وارد کنید"}
      />
      <div>
        <SignUpForm />
      </div>
    </div>
  );
};

export default SignUpStep1;
