import CodeInput from "../../../atom/codeInput/CodeInput";
import Primary from "../Primary";

const SendCode = () => {
  return (
    <div
      className="
      mt-50
      animate__animated animate__fadeInUp
        relative  mx-auto bottom-13
        flex flex-col items-center justify-start
        gap-8
        z-1000
        w-[clamp(300px,85vw,403px)]
        min-h-[clamp(400px,60vh,535px)]
        max-h-150
        px-4 py-8
        shadow-lg
        bg-form-background rounded-3xl    
    "
    >
      <Primary
        title={"ایجاد حساب کاربری"}
        subTitle={"رمز یکبار مصرف را وارد کنید"}
        backButton={true}
      />
      <CodeInput />
    </div>
  );
};

export default SendCode;
